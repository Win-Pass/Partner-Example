import { Hono } from 'hono'
import { setCookie, getCookie, deleteCookie } from 'hono/cookie'
import * as oidc from 'openid-client'
import { generateBonusPage } from './bonus'
import { bonuses } from './data/bonuses'
import { generateNoBonusPage } from './no_bonus'
import { generateMainPage } from './main'
import { generateLoginPage } from './login'

// Environment bindings
interface Env {
  ISSUER_URL: string
  CLIENT_ID: string
  REDIRECT_URI: string
  SESSION_SECRET: string,
  KYCAID_API_KEY: string,
  SESSIONS_KV: KVNamespace
}

const app = new Hono<{ Bindings: Env }>()

// 🔍 Discover configuration at cold start
let configuration: oidc.DiscoveredConfiguration

async function getConfig(env: Env) {
  if (!configuration) {
    console.log('🔍 Discovering OIDC provider from', env.ISSUER_URL)
    configuration = await oidc.discovery(new URL(env.ISSUER_URL), env.CLIENT_ID)
    console.log('✅ Discovered OIDC provider')
  }
  return configuration
}

function sanitizeRedirect(target: string | null | undefined, origin: string) {
  if (!target) return '/'

  try {
    const parsed = new URL(target, origin)

    if (parsed.origin !== origin) {
      return '/'
    }

    // Return as relative path to avoid issuing absolute redirects
    return `${parsed.pathname}${parsed.search}${parsed.hash || ''}` || '/'
  } catch {
    return '/'
  }
}

// 1️⃣ Root
app.get('/', async (c) => {
  const session_id = getCookie(c, 'winpass_session_id')
  if (!session_id) {
    // user not logged in — redirect to login
    return c.html(generateLoginPage())
  }

  const session_data = await c.env.SESSIONS_KV.get(`session:${session_id}`)
  if (!session_data) {
    // session expired
    return c.html(generateLoginPage())
  }

  const { tokens, user_info} = JSON.parse(session_data)

  return c.html(generateMainPage(user_info, tokens))
})

// 2️⃣ Login route
app.get('/login', async (c) => {
  const env = c.env

  const code_verifier = oidc.randomPKCECodeVerifier()
  const code_challenge = await oidc.calculatePKCECodeChallenge(code_verifier)
  const state = oidc.randomState()
  const nonce = oidc.randomNonce()
  const origin = new URL(c.req.url).origin
  const redirectAfterLogin = sanitizeRedirect(c.req.query('redirect'), origin)


  await c.env.SESSIONS_KV.put(`pkce:${state}`, JSON.stringify({
    code_verifier,
    redirectAfterLogin
  }), { expirationTtl: 300 })

  const conf = await getConfig(env)
  const url = oidc.buildAuthorizationUrl(conf, {
    client_id: env.CLIENT_ID,
    token_endpoint_auth_method: 'none',
    response_type: 'code',
    redirect_uri: env.REDIRECT_URI,
    scope: 'openid profile',
    state,
    nonce,
    code_challenge,
    code_challenge_method: 'S256'
  })

  // Save PKCE and state in cookies
  const transientCookieOptions = {
    httpOnly: true,
    path: '/',
    secure: true,
    sameSite: 'Lax' as const,
    maxAge: 3000
  }

  setCookie(c, 'oidc_state', state, transientCookieOptions)
  setCookie(c, 'oidc_nonce', nonce, transientCookieOptions)

  console.log('Redirecting to', url)
  return c.redirect(url)
})

app.get('/logout', async (c) => {
  const session_id = getCookie(c, 'winpass_session_id')
  if (session_id) {
    // Remove session if exists
    c.env.SESSIONS_KV.delete(`session:${session_id}`)
  }

  // Remove cookie
  deleteCookie(c, 'winpass_session_id');

  // logout from winpass.dev
  return c.redirect(`${c.env.ISSUER_URL}/logout?redirect=${encodeURIComponent('https://winpass.me/')}`)
})

app.get('/update', async (c) => {
  const session_id = getCookie(c, 'winpass_session_id')
  if (!session_id) {
    return c.redirect(`/login?redirect=${encodeURIComponent(c.req.path)}`)
  }

  const sessionData = await c.env.SESSIONS_KV.get(`session:${session_id}`)
  if (!sessionData) {
    return c.redirect(`/login?redirect=${encodeURIComponent(c.req.path)}`)
  }

  const { tokens } = JSON.parse(sessionData)

  try {
    const payload = {
      partner_id: 'winpass-me',
      partner_player_id: 'player-12345',
      profile_status: 'active',
      last_deposit_date: '2024-01-15T12:34:56Z',
      risk_flags: ['self_excluded', 'pep']
    }

    const response = await fetch('https://winpass.dev/api/v1/partner/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        Authorization: `Bearer ${tokens.access_token}`
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const errorBody = await response.text()
      return c.json(
        {
          error: 'Failed to update partner profile',
          status: response.status,
          body: errorBody
        },
        response.status
      )
    }

    const result = await response.json()
    return c.json(result)
  } catch (err: any) {
    console.error('Failed to fetch protected resource', err)
    return c.json(
      {
        error: 'Unable to complete protected resource request',
        message: err?.message ?? 'Unknown error'
      },
      500
    )
  }
})

// 3️⃣ Callback route
app.get('/callback', async (c) => {
  const env = c.env
  const conf = await getConfig(env)

  const state = getCookie(c, 'oidc_state')

  const stateData = await c.env.SESSIONS_KV.get(`pkce:${state}`)
  if (!stateData) {
    return c.text('Session expired', 400)
  }

    const { code_verifier, redirectAfterLogin } = JSON.parse(stateData)
    const currentOrigin = new URL(c.req.url).origin
    const safeRedirect = sanitizeRedirect(redirectAfterLogin, currentOrigin)

  try {
    const currentUrl = new URL(c.req.url)
    const tokens = await oidc.authorizationCodeGrant(
      conf,
      currentUrl,
      {
        expectedState: state!,
        pkceCodeVerifier: code_verifier!
      }
    )

    const user_info = await oidc.fetchUserInfo(
      conf,
      tokens.access_token,
      oidc.skipSubjectCheck
    )

    const session_id = crypto.randomUUID()
    await c.env.SESSIONS_KV.put(`session:${session_id}`, JSON.stringify({ tokens, user_info }), {
      expirationTtl: tokens.expires_in
    })

    setCookie(c, 'winpass_session_id', session_id, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'Lax',
      maxAge: tokens.expires_in
    })

    return c.redirect(safeRedirect)
  } catch (err: any) {
    if (!err.cause) {
      return c.text(err.stack || 'Internal Server Error', 500)
    }

    return c.html(`
        <h2>❌ You are doing something wrong ..... </h2>
        <h3> Error ${err.cause.error}</h3>
        <h3> Reason: ${err.cause.error_description || 'No descrition yet'} </h3>
      `);
  }
})

app.get('/bonus/:bonus_id', async (c) => {  
  const session_id = getCookie(c, 'winpass_session_id')
  if (!session_id) {
    // user not logged in — redirect to login
    return c.redirect(`/login?redirect=${encodeURIComponent(c.req.path)}`)
  }

  const session_data = await c.env.SESSIONS_KV.get(`session:${session_id}`)
  if (!session_data) {
    // session expired
    return c.redirect(`/login?redirect=${encodeURIComponent(c.req.path)}`)
  }

  const session = JSON.parse(session_data)
  const bonus_id = c.req.param('bonus_id')

  const verification_id = session.user_info.kyc_id

  if (!verification_id) {
    throw new Error('There is no partner verification_id was provided');
  }

  const resp = await fetch(`https://api.kycaid.com/verifications/${verification_id}`, {
			method: "GET",
			headers: {
        "Content-Type": "application/json",
			  Authorization: `Token ${c.env.KYCAID_API_KEY}`,
      }
		});

		if (!resp.ok) {
			throw new Error(`Getting KYC Profile Failed: ${resp.status} ${await resp.text()}`);
		}

    const kyc = await resp.json()

    const bonus = bonuses.find(x => x.bonusId === bonus_id && x.partnerId === "winpass-me")
    if (bonus === undefined) {
      return c.html(generateNoBonusPage(session.user_info, kyc))
    }
  
    return c.html(generateBonusPage(bonus, session.user_info, kyc))
})

app.post('/balance', async (c) => {
  return c.json ({ balance: 500, bonus: 200, currency:'UAH' }, 200)
})

export default app

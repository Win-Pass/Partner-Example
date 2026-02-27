export const generateMainPage = (user_info, tokens) => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Account Overview | WinPass Casino</title>
<style>
  body {
    margin: 0;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    color: #fff;
    background: radial-gradient(circle at 30% 20%, #0f2027, #203a43, #2c5364);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 2rem 1.5rem 3rem;
  }

  .layout {
    width: min(90%, 420px);
    display: flex;
    flex-direction: column;
    gap: 1.8rem;
  }

  .user-bar {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 1.2rem 1.4rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(12px);
  }

  .user-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00e6ac, #00b8d9);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    color: #000;
  }

  .user-info {
    display: flex;
    flex-direction: column;
    font-size: 0.95rem;
    align-items: flex-end;
    text-align: right;
    flex: 1;
  }

  .user-name {
    color: #fff;
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: 0.3px;
  }

  .user-balance {
    color: #ffc44f;
    font-size: 0.9rem;
    font-weight: 500;
  }

  .section {
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
  }

  .page-header {
    text-align: center;
    padding: 1.8rem 1.5rem;
  }

  .page-title {
    margin: 0;
    font-size: 1.6rem;
    font-weight: 700;
    letter-spacing: 0.4px;
  }

  .page-subtitle {
    margin: 0.6rem 0 0;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.75);
    letter-spacing: 0.2px;
  }

  .logout {
    text-align: center;
  }

  .logout-link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.9rem 2.4rem;
    border-radius: 9999px;
    background: linear-gradient(90deg, #ff5858, #f09819);
    color: #0c0c0c;
    font-weight: 700;
    font-size: 0.95rem;
    letter-spacing: 0.3px;
    text-decoration: none;
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .logout-link:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }

  .profile {
    text-align: center;
  }

 .profile-link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.9rem 2.4rem;
    border-radius: 9999px;
    background: linear-gradient(90deg, #ff5858, #f09819);
    color: #0c0c0c;
    font-weight: 700;
    font-size: 0.95rem;
    letter-spacing: 0.3px;
    text-decoration: none;
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .profile-link:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
  }

  .section-title {
    margin: 0 0 1rem;
    font-size: 1rem;
    font-weight: 600;
    color: #00e6ac;
    letter-spacing: 0.3px;
  }

  dl {
    margin: 0;
    padding: 0;
  }

  dl div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 0.4rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  dl div:last-child {
    border-bottom: none;
  }

  dt {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 600;
  }

  dd {
    margin: 0;
    font-size: 0.8rem;
    color: #e0e6ff;
    font-weight: 500;
    text-align: right;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    body {
      padding: 1.4rem 1rem 2.4rem;
    }

    .layout {
      width: 100%;
    }
  }
</style>
</head>
<body>
  <main class="layout">
    <header class="page-header">
      <h1 class="page-title">Account Overview</h1>
      <p class="page-subtitle">Review your profile, session, and tokens in one place.</p>
    </header>

    <div class="user-bar" id="userBar">
      <div class="user-avatar" id="userAvatar">?</div>
      <div class="user-info">
        <div class="user-name" id="userName">${user_info.phone_number}</div>
        <div class="user-balance" id="verification">$342</div>
      </div>
    </div>

    <section class="section">
      <h4 class="section-title">User Info</h4>
      <dl>
        <div>
          <dt>Sub</dt>
          <dd>${user_info.sub || '—'}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>${user_info.phone_number || '—'}</dd>
        </div>
        <div>
          <dt>KYC ID</dt>
          <dd>${user_info.kyc_id || '—'}</dd>
        </div>
        <div>
          <dt>KYC Status</dt>
          <dd>${user_info.kyc_status || '—'}</dd>
        </div>
        <div>
          <dt>KYC Verified</dt>
          <dd>${user_info.kyc_verified || '—'}</dd>
        </div>
      </dl>
    </section>

    <section class="section">
      <h4 class="section-title">Session Info</h4>
      <dl>
        <div>
          <dt>Access Token</dt>
          <dd>${tokens.access_token || '—'}</dd>
        </div>
        <div>
          <dt>Token Type</dt>
          <dd>${tokens.token_type || '—'}</dd>
        </div>
        <div>
          <dt>Expires In</dt>
          <dd>${tokens.expires_in || '—'}</dd>
        </div>
        <div>
          <dt>ID Token</dt>
          <dd>${tokens.id_token || '—'}</dd>
        </div>
        <div>
          <dt>Refresh Token</dt>
          <dd>${tokens.refresh_token || '—'}</dd>
        </div>
      </dl>
    </section>
    <section class="section profile">
      <a class="profile-link" href="/update">Update Profile</a>
    </section>
    <section class="section logout">
      <a class="logout-link" href="/logout">Logout</a>
    </section>
  </main>
</body>
</html>
`

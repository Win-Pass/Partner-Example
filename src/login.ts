export const generateLoginPage = () => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Sign In | WinPass Casino</title>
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

  .section {
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
    text-align: center;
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

  .login-message {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #d0d8ff;
    margin-bottom: 1.8rem;
  }

  .login-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.9rem 2.6rem;
    border-radius: 9999px;
    background: linear-gradient(90deg, #ff8a00, #ffda47);
    color: #0c0c0c;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.3px;
    text-decoration: none;
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .login-link:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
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
      <h1 class="page-title">WinPass Casino</h1>
      <p class="page-subtitle">Sign in securely to continue to your personalized dashboard.</p>
    </header>

    <section class="section">
      <p class="login-message">
        Connect with your WinPass account to unlock bonuses, track verification status, and manage active sessions.
      </p>
      <a class="login-link" href="/login">Login with WinPass</a>
    </section>
  </main>
</body>
</html>
`

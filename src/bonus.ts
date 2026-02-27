export const generateBonusPage = (bonus, user_info, kyc) => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Welcome Bonus | WinPass Casino</title>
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

  .user-actions a {
    color: #00e6ac;
    font-weight: 600;
    text-decoration: none;
    font-size: 0.85rem;
  }

  .user-actions a:hover {
    text-decoration: underline;
  }

  .bonus-card {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(12px);
    padding: 2.5rem;
    text-align: center;
  }

  .bonus-image {
    width: 100%;
    max-height: 220px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 1.5rem;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }

  .bonus-logo {
    font-weight: 700;
    font-size: 1.7rem;
    letter-spacing: 0.4px;
    margin-bottom: 1rem;
    color: #fff;
  }

  .bonus-amount {
    font-size: 1.15rem;
    font-weight: 600;
    color: #ffc44f;
    margin-bottom: 1rem;
  }

  .bonus-sub {
    font-size: 0.95rem;
    color: #d0d8ff;
    margin-bottom: 1.5rem;
    line-height: 1.6;
    white-space: pre-line;
  }

  .cta-btn {
    display: inline-block;
    padding: 0.9rem 2.2rem;
    border-radius: 9999px;
    background: linear-gradient(90deg, #ff8a00, #ffda47);
    color: #000;
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: 0.3px;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: none;
  }

  .cta-btn:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
  }

  .terms {
    font-size: 0.8rem;
    margin-top: 1.2rem;
    color: #aaa;
  }

  .technical {
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
  }

  .technical-title {
    margin: 0 0 1rem;
    font-size: 0.88rem;
    font-weight: 600;
    color: #00e6ac;
    letter-spacing: 0.3px;
  }

  .technical-list {
    margin: 0;
    padding: 0;
  }

  .technical-list div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 0.4rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .technical-list div:last-child {
    border-bottom: none;
  }

  .technical-list dt {
    font-size: 0.72rem;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 600;
  }

  .technical-list dd {
    margin: 0;
    font-size: 0.72rem;
    color: #e0e6ff;
    font-weight: 500;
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

  @media (max-width: 600px) {
    body {
      padding: 1.4rem 1rem 2.4rem;
    }

    .layout {
      width: 100%;
    }

    .bonus-card {
      padding: 1.8rem;
    }

    .bonus-logo {
      font-size: 1.35rem;
    }

    .bonus-amount {
      font-size: 1.05rem;
    }

    .bonus-sub {
      font-size: 0.9rem;
    }

    .technical {
      padding: 1.2rem;
    }
  }
</style>
</head>
<body>
  <main class="layout">
    <header class="section page-header">
      <h1 class="page-title">Welcome to Winpass <br/>Demo Site</h1>
      <p class="page-subtitle">All bonuses are created to verify how SSO and KYC work together.</p>
    </header>

    <!-- 🧑‍💻 User info bar -->
    <div class="user-bar" id="userBar">
      <div class="user-avatar" id="userAvatar">?</div>
      <div class="user-info">
        <div class="user-name" id="userName">${user_info.phone_number}</div>
        <div class="user-balance" id="verification">$342</div>
      </div>
    </div>

    <!-- 💰 Bonus Card -->
    <div class="bonus-card">
      <img
        class="bonus-image"
        src="${(bonus.details && (bonus.details.imageUrl || 'https://images.unsplash.com/photo-1601352209939-c7c0c585bf6d?auto=format&fit=crop&w=720&q=80'))}"
        alt="Bonus offer visual"
        loading="lazy"
      />
      <div class="bonus-logo">${bonus.details.title}</div>
      <div class="bonus-amount">${bonus.details.description}</div>
      <div class="bonus-sub">${bonus.details.text}</div>
      <a href="/claim" class="cta-btn">Claim Bonus</a>
      <div class="terms">18+ | New players only | T&Cs apply</div>
    </div>

    <section class="technical">
      <h4 class="technical-title">KYC Details</h4>
      <dl class="technical-list">
        <div>
          <dt>Verification ID</dt>
          <dd>${kyc.verification_id || '—'}</dd>
        </div>
        <div>
          <dt>Applicant ID</dt>
          <dd>${kyc.applicant_id || '—'}</dd>
        </div>
        <div>
          <dt>Verified</dt>
          <dd>${kyc.verified || '—'}</dd>
        </div>
      </dl>
    </section>
  </main>
</body>
</html>
`

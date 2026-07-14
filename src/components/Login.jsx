import { useState } from 'react';

const VALID_USER = 'qa_user';
const VALID_PASS = 'selenium123';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const user = username.trim();
    const pass = password.trim();

    if (!user || !pass) {
      setError('Username and password are required.');
      return;
    }

    if (user === VALID_USER && pass === VALID_PASS) {
      onLogin(user);
      return;
    }

    setError('Invalid username or password.');
  }

  return (
    <section className="panel" data-testid="login-panel">
      <h2>Sign in</h2>
      <p style={{ color: 'var(--muted)', marginTop: 0, fontSize: '0.9rem' }}>
        Use <code>qa_user</code> / <code>selenium123</code>
      </p>
      <form data-testid="login-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            data-testid="login-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            data-testid="login-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        {error && (
          <p className="error" data-testid="login-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-primary" data-testid="login-submit">
          Sign in
        </button>
      </form>
    </section>
  );
}

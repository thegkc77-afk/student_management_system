import { useState } from 'react';
import { authApi } from '../api';

export default function AuthForm({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setShowPassword(false);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (mode === 'register') {
        await authApi.register({
          name: form.name,
          email: form.email,
          password: form.password
        });
        setSuccess('Registration successful! Please sign in with your credentials.');
        setMode('login');
        setForm((prev) => ({ ...prev, password: '' }));
      } else {
        const res = await authApi.login({
          email: form.email,
          password: form.password
        });
        onAuthSuccess(res.token, res.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Student Management System</h1>
          <p>{mode === 'login' ? 'Sign in to access the dashboard' : 'Create a new student account'}</p>
        </div>

        <div className="tab-group">
          <button
            type="button"
            className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Aarav Kumar"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. aarav@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Minimum 6 characters"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign In'
                : 'Create Student Account'}
          </button>
        </form>

        {mode === 'login' && (
          <div className="admin-hint">
            <div className="admin-hint-header">
              <span>Admin Access</span>
              <button
                type="button"
                className="admin-fill-btn"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    email: 'admin@studentmgmt.com',
                    password: 'Admin@1234'
                  }))
                }
              >
                Fill Admin
              </button>
            </div>
            <div>Email: <code>admin@studentmgmt.com</code></div>
            <div>Password: <code>Admin@1234</code></div>
          </div>
        )}
      </div>
    </div>
  );
}

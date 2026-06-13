import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logout } from './authSlice';
import { clearUserProfile } from '../user/userSlice';

export default function AuthPanel() {
  const dispatch = useDispatch();
  const { isAuthenticated, user, token, loading, error } = useSelector((state) => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (username.trim() === '' || password.trim() === '') {
      setValidationError('Please populate both credentials.');
      return;
    }

    dispatch(loginUser({ username, password }));
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearUserProfile()); // Clean profile state in sync
    setUsername('');
    setPassword('');
  };

  return (
    <div className="card-container">
      <div className="card-header">
        <span className="card-badge badge-primary">Auth Manager</span>
        <h3>Authentication Slice</h3>
        <p>Demonstrates Async Thunk login simulations and token management.</p>
      </div>

      <div className="card-content">
        {!isAuthenticated ? (
          /* Login Form */
          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="alert-error">⚠️ {error}</div>}
            {validationError && <div className="alert-error">⚠️ {validationError}</div>}

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="e.g. admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="e.g. password123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="credentials-tip">
              <strong>Demo Credentials:</strong> admin / password123
            </div>

            <button type="submit" className="action-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span> Authenticating...
                </>
              ) : (
                'Login Session'
              )}
            </button>
          </form>
        ) : (
          /* Logged In Info */
          <div className="auth-success-panel">
            <div className="auth-user-badge">
              <span className="avatar-icon">👤</span>
              <div>
                <h4>{user?.username}</h4>
                <p>{user?.email}</p>
              </div>
            </div>

            <div className="auth-token-box">
              <h5>Session Token (Redux State)</h5>
              <pre>
                <code>{token}</code>
              </pre>
            </div>

            <button onClick={handleLogout} className="action-btn btn-secondary">
              Logout Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile, updateProfile } from './userSlice';

export default function UserProfile() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { profile, loading, error } = useSelector((state) => state.user);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(1);

  // Auto fetch user profile once logged in
  useEffect(() => {
    if (isAuthenticated && !profile && !loading && !error) {
      dispatch(fetchUserProfile(selectedUserId));
    }
  }, [isAuthenticated, profile, dispatch, selectedUserId]);

  // Sync edit form fields with profile state
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
    }
  }, [profile]);

  const handleFetchUser = (id) => {
    setSelectedUserId(id);
    setIsEditing(false);
    dispatch(fetchUserProfile(id));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (name.trim() === '' || email.trim() === '') return;
    
    dispatch(updateProfile({ name: name.trim(), email: email.trim() }));
    setIsEditing(false);
  };

  return (
    <div className="card-container profile-container">
      {/* 1. Unauthenticated Lock Overlay */}
      {!isAuthenticated && (
        <div className="card-lock-overlay">
          <div className="lock-content">
            <span className="lock-icon">🔒</span>
            <h4>Widget Locked</h4>
            <p>Authentication is required. Sign in using the credentials in the Auth Widget to unlock profile controls.</p>
          </div>
        </div>
      )}

      <div className="card-header">
        <span className="card-badge badge-secondary">User Slice</span>
        <h3>User Profile Manager</h3>
        <p>Demonstrates async REST requests, loading skeletons, and inline store updates.</p>
      </div>

      <div className="card-content">
        {/* User Selector Tabs */}
        {isAuthenticated && (
          <div className="user-tabs-deck">
            <span className="tab-label">Switch API Node:</span>
            {[1, 2, 3, 99].map((id) => (
              <button
                key={id}
                className={`tab-btn ${selectedUserId === id ? 'tab-btn-active' : ''} ${id === 99 ? 'tab-btn-error' : ''}`}
                onClick={() => handleFetchUser(id)}
                disabled={loading}
              >
                {id === 99 ? 'Force 404 Error' : `User ${id}`}
              </button>
            ))}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="skeleton-card">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-lines">
              <div className="skeleton-line width-large"></div>
              <div className="skeleton-line width-medium"></div>
              <div className="skeleton-line width-small"></div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="profile-error-box">
            <div className="alert-error">⚠️ {error}</div>
            <button className="action-btn" onClick={() => handleFetchUser(selectedUserId)}>
              Retry Fetch
            </button>
          </div>
        )}

        {/* Success Profile Details */}
        {profile && !loading && !error && (
          <div className="profile-card-content">
            {!isEditing ? (
              /* View Mode */
              <div className="profile-view-details">
                <div className="profile-hero">
                  <div className="profile-hero-avatar">
                    {profile.name.charAt(0)}
                  </div>
                  <div>
                    <h4>{profile.name}</h4>
                    <p>{profile.company}</p>
                  </div>
                </div>

                <div className="profile-details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Email Address</span>
                    <span className="detail-value">{profile.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Contact Number</span>
                    <span className="detail-value">{profile.phone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Domain Website</span>
                    <span className="detail-value">{profile.website}</span>
                  </div>
                </div>

                <div className="profile-bio-box">
                  <h5>Profile Bio (Stored in state)</h5>
                  <p>{profile.bio}</p>
                </div>

                <button onClick={() => setIsEditing(true)} className="action-btn">
                  Edit Profile Fields
                </button>
              </div>
            ) : (
              /* Edit Form Mode */
              <form onSubmit={handleSave} className="profile-edit-form">
                <div className="form-group">
                  <label htmlFor="edit-name">Profile Name</label>
                  <input
                    id="edit-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-email">Email Address</label>
                  <input
                    id="edit-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="edit-actions-row">
                  <button type="submit" className="action-btn">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="action-btn btn-secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

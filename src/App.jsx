import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import AuthPanel from './features/auth/AuthPanel';
import ThemeSelector from './features/theme/ThemeSelector';
import UserProfile from './features/user/UserProfile';
import StoreVisualizer from './components/StoreVisualizer';

export default function App() {
  const { mode, primaryColor } = useSelector((state) => state.theme);

  // Synchronize document body classes with theme slice state
  useEffect(() => {
    document.body.className = `theme-${mode} color-${primaryColor}`;
  }, [mode, primaryColor]);

  return (
    <div className="dashboard-container">
      {/* Header bar */}
      <header className="dashboard-header">
        <div className="header-title">
          <h1>State Management Architecture Demo</h1>
          <p>Production-Grade React Dashboard with Redux Toolkit Slice-Feature Structures</p>
        </div>
        <div className="header-status-badge">
          <span className="status-dot"></span>
          Redux Store Subscribed
        </div>
      </header>

      {/* Grid Dashboard */}
      <main className="dashboard-grid">
        {/* Left Side Column: Auth & Theme */}
        <section className="grid-col-sidebar">
          <AuthPanel />
          <ThemeSelector />
        </section>

        {/* Center Column: User Profile Manager */}
        <section className="grid-col-center">
          <UserProfile />
        </section>

        {/* Right Column: Live Store State Visualizer */}
        <section className="grid-col-visualizer">
          <StoreVisualizer />
        </section>
      </main>
    </div>
  );
}

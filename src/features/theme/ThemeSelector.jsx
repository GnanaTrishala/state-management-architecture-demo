import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, setPrimaryColor } from './themeSlice';

const ACCENTS = [
  { name: 'Indigo', value: 'indigo', colorHex: '#6366f1' },
  { name: 'Emerald', value: 'emerald', colorHex: '#10b981' },
  { name: 'Rose', value: 'rose', colorHex: '#f43f5e' },
  { name: 'Amber', value: 'amber', colorHex: '#f59e0b' },
];

export default function ThemeSelector() {
  const dispatch = useDispatch();
  const { mode, primaryColor } = useSelector((state) => state.theme);

  return (
    <div className="card-container">
      <div className="card-header">
        <span className="card-badge badge-accent">Theme Slice</span>
        <h3>Theme Customizer</h3>
        <p>Demonstrates global theme variable overrides synchronized in state.</p>
      </div>

      <div className="card-content">
        {/* Toggle Theme Mode */}
        <div className="theme-toggle-row">
          <span>Dark / Light Mode:</span>
          <button className="theme-mode-btn" onClick={() => dispatch(toggleTheme())}>
            {mode === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>

        {/* Accent Colors Selector */}
        <div className="theme-accents-section">
          <h5>Accent Theme Color</h5>
          <div className="accent-chips-deck">
            {ACCENTS.map((accent) => (
              <button
                key={accent.value}
                className={`accent-chip ${primaryColor === accent.value ? 'accent-chip-active' : ''}`}
                onClick={() => dispatch(setPrimaryColor(accent.value))}
                title={`Set accent color to ${accent.name}`}
              >
                <span
                  className="color-dot"
                  style={{ backgroundColor: accent.colorHex }}
                ></span>
                {accent.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';

export default function SettingsToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const panelStyle = {
    padding: '20px',
    borderRadius: '8px',
    backgroundColor: theme === 'light' ? '#ffffff' : '#2d2d2d',
    color: theme === 'light' ? '#000000' : '#ffffff',
    transition: 'all 0.3s ease',
    border: theme === 'light' ? '1px solid #e0e0e0' : '1px solid #404040'
  };

  const buttonStyle: React.CSSProperties = {
    padding: '10px 20px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: 'all 0.2s ease'
  };

  const themeButtonStyle = {
    ...buttonStyle,
    backgroundColor: theme === 'light' ? '#0070f3' : '#ffa500',
    color: 'white'
  };

  const toggleButtonStyle = (active: boolean) => ({
    ...buttonStyle,
    backgroundColor: active ? '#4caf50' : '#f44336',
    color: 'white',
    marginLeft: '10px'
  });

  return (
    <div style={panelStyle}>
      <h3 style={{ marginBottom: '25px' }}>
        {theme === 'light' ? '☀️' : '🌙'} Dashboard Settings
      </h3>

      {/* Theme Toggle */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '10px'
        }}>
          <span style={{ fontSize: '16px' }}>Theme Mode:</span>
          <button onClick={toggleTheme} style={themeButtonStyle}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
        </label>
        <p style={{ fontSize: '12px', color: theme === 'light' ? '#666' : '#aaa', margin: 0 }}>
          Current: {theme.charAt(0).toUpperCase() + theme.slice(1)} Mode
        </p>
      </div>

      <hr style={{ 
        border: 'none', 
        borderTop: theme === 'light' ? '1px solid #e0e0e0' : '1px solid #404040',
        margin: '20px 0'
      }} />

      {/* Notifications Toggle */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '10px'
        }}>
          <span style={{ fontSize: '16px' }}>🔔 Notifications:</span>
          <button 
            onClick={() => setNotifications(!notifications)} 
            style={toggleButtonStyle(notifications)}
          >
            {notifications ? 'Enabled' : 'Disabled'}
          </button>
        </label>
        <p style={{ fontSize: '12px', color: theme === 'light' ? '#666' : '#aaa', margin: 0 }}>
          {notifications ? 'You will receive notifications' : 'Notifications are muted'}
        </p>
      </div>

      <hr style={{ 
        border: 'none', 
        borderTop: theme === 'light' ? '1px solid #e0e0e0' : '1px solid #404040',
        margin: '20px 0'
      }} />

      {/* Auto-save Toggle */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '10px'
        }}>
          <span style={{ fontSize: '16px' }}>💾 Auto-save:</span>
          <button 
            onClick={() => setAutoSave(!autoSave)} 
            style={toggleButtonStyle(autoSave)}
          >
            {autoSave ? 'Enabled' : 'Disabled'}
          </button>
        </label>
        <p style={{ fontSize: '12px', color: theme === 'light' ? '#666' : '#aaa', margin: 0 }}>
          {autoSave ? 'Changes are saved automatically' : 'Manual save required'}
        </p>
      </div>

      <div style={{
        marginTop: '25px',
        padding: '15px',
        backgroundColor: theme === 'light' ? '#f0f7ff' : '#1a3a52',
        borderRadius: '5px',
        fontSize: '13px'
      }}>
        <strong>💡 Client Component Features:</strong>
        <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
          <li>Uses useState hook for interactivity</li>
          <li>Handles onClick events</li>
          <li>Updates UI based on state changes</li>
          <li>Runs in the browser (client-side)</li>
        </ul>
      </div>
    </div>
  );
}

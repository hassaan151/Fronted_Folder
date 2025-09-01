import React, { useState } from 'react';

export default function Card() {
  const [theme, setTheme] = useState('light');
  const isDark = theme === 'dark';

  const pageStyle = {
    position: 'relative',
    minHeight: '100vh',
    backgroundColor: isDark ? '#121212' : '#f5f5f5',
    transition: 'background-color 0.3s ease',
  };

  const cardStyle = {
    width: '300px',
    margin: '20px auto',
    padding: '16px',
    backgroundColor: '#fff', // Always white
    color: '#333',           // Always dark text
    borderRadius: '8px',
    border: '1px solid black',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    textAlign: 'center',
    fontFamily: 'sans-serif',
    overflow: 'hidden',
  };

  const buttonStyle = {
    backgroundColor: 'blue',
    color: 'white',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '10px',
  };

  const switchButtonStyle = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    backgroundColor: isDark ? '#555' : '#eee',
    color: isDark ? '#fff' : '#000',
    border: '1px solid #ccc',
    padding: '6px 10px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '12px',
    zIndex: 999,
  };

  return (
    <div style={pageStyle}>
      {/* Theme Toggle Button (top-left) */}
      <button
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        style={switchButtonStyle}
      >
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>

      {/* Static Card */}
      <div style={cardStyle}>
        <img
          src="https://static3.webx.pk/files/72653/Images/1-72653-0-090324125404988.jpg"
          alt="Product"
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '5px',
          }}
        />

        <h3 style={{ margin: '12px 0', fontSize: '18px' }}>
          MSI RX 580 ARMOR 8GB
        </h3>

        <div style={{ color: 'gold', marginBottom: '8px' }}>
          ★★★★<span style={{ color: '#ccc' }}>★</span>
          <span style={{ color: '#555', marginLeft: '6px' }}>4.0</span>
        </div>

        <div style={{ fontSize: '20px', fontWeight: 'bold', margin: '10px 0' }}>
          $499
        </div>

        <button style={buttonStyle}>Add to cart</button>
      </div>
    </div>
  );
}

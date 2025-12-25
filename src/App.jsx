import React from 'react';
import CodeRainBackground from './components/CodeRainBackground';
import QRCard from './components/QRCard';

function App() {
  // You can easily change this URL or make it dynamic later
  const targetUrl = "https://example.com/payment-gateway";

  return (
    <>
      <CodeRainBackground />
      <main style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <QRCard url={targetUrl} />
      </main>
    </>
  );
}

export default App;

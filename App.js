import React from 'react';
import WeatherWidget from './components/WeatherWidget/WeatherWidget';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>
        🌐 AI Personal Dashboard
      </h1>
      <WeatherWidget />
      <ChatWidget />
    </div>
  );
}

export default App;

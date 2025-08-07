import React, { useState } from 'react';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const handleSearch = () => {
    // Dummy weather data for demonstration
    const dummyData = {
      name: city,
      temperature: 27,
      description: 'Partly cloudy',
    };
    setWeather(dummyData);
  };

  return (
    <div className="app-container">
      <h1>Weather Forecast</h1>
      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Get Weather</button>
      <WeatherCard weatherData={weather} />
    </div>
  );
}

export default App;
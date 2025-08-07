import React from 'react';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return <p>No data</p>;

  const { name, temperature, description } = weatherData;

  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{description}</p>
      <p>Temperature: {temperature}°C</p>
    </div>
  );
};

export default WeatherCard;
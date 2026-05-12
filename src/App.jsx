import { useState } from 'react';
import './App.css';

import SearchForm from './components/SearchForm';
import WeatherCard from './components/WeatherCard';
import StatusMessage from './components/StatusMessage';

function App() {

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';

  const getWeather = async () => {

    setLoading(true);
    setError('');

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (data.cod === 200) {
      setWeather(data);
    } else {
      setError('City not found');
      setWeather(null);
    }

    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(city === '') return;

    getWeather();
  };

  return (
    <div className="app">

      <h1>Weather App</h1>

      <SearchForm
        city={city}
        setCity={setCity}
        handleSubmit={handleSubmit}
      />

      {loading && <StatusMessage type="loading" message="Loading..." />}

      {error && <StatusMessage type="error" message={error} />}

      {weather && <WeatherCard weather={weather} />}

    </div>
  );
}

export default App;
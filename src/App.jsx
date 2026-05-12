import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchForm from './components/SearchForm'

function App() {
  const[city, setCity] = useState('');
  const[weather, setWeather] = useState(null);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState(null);

  const API_KEY = 'ae7b376a3ebcd3e5c18443fd4f4d4f38'; 

  const getWeather = async () => {
     const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`);
      const data = await response.json();
      setWeather(data);
      console.log(data);
    }


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(city);
  }
  return (
    <div>
      <SearchForm city={city} setCity={setCity} handleSubmit={handleSubmit} />  
    </div>
  )
}

export default App

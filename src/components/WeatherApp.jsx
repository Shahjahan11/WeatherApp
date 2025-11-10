import React,{useState} from 'react';
export default function WeatherApp()
{
    const[city,setCity]=useState('');
    const[weather,setWeather]=useState(null);

    const getWeather = async () => {
  if (!city.trim()) return;


  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    alert("City not found!");
    return;
  }

  const { latitude, longitude } = geoData.results[0];

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );
  const weatherData = await weatherRes.json();
  setWeather(weatherData.current_weather);
};


        return(
            <div> 
            <h1>Weather App</h1>
            <input
              type="text"
              value={city}
              onChange={(e)=> setCity(e.target.value)}
              placeholder='Enter city Name'
              
            />
            <button onClick={getWeather} >
                Get Weather
            </button>
            {weather && (
        <div>
          <h2>Temperature: {weather.temperature}°C</h2>
          <p>Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
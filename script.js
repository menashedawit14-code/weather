// ✅ Your OpenWeather API key
const OPENWEATHER_API_KEY = "e94bdc86010e979dd4481bda0bbc9bf7";

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const weatherCard = document.getElementById('weatherResult');

  if (!city) {
    weatherCard.innerHTML = "<h2>Weather</h2><p>Please enter a city name.</p>";
    return;
  }

  try {
    // 1. Get city coordinates
    const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${OPENWEATHER_API_KEY}`);
    const geoData = await geoRes.json();

    if (geoData.length === 0) {
      weatherCard.innerHTML = "<h2>Weather</h2><p>City not found.</p>";
      return;
    }

    const { lat, lon } = geoData[0];

    // 2. Get weather forecast
    const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`);
    const weatherData = await weatherRes.json();

    const current = weatherData.list[0];

    // 3. Display results
    weatherCard.innerHTML = `
      <h2>${city}</h2>
      <p>🌡 Temp: ${current.main.temp} °C</p>
      <p>☁️ ${current.weather[0].description}</p>
      <p>💨 Wind: ${current.wind.speed} m/s</p>
    `;
  } catch (error) {
    console.error(error);
    weatherCard.innerHTML = "<h2>Weather</h2><p>Failed to fetch data.</p>";
  }
}

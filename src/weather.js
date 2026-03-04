const axios = require('axios');

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetch geocoding data for a city
 * @param {string} city - City name
 * @returns {Promise} Geocoding data
 */
async function getCoordinates(city) {
  try {
    const response = await axios.get(GEOCODING_API, {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }

    return response.data.results[0];
  } catch (error) {
    throw new Error(`Unable to find city "${city}". Please check the spelling.`);
  }
}

/**
 * Fetch weather data for coordinates
 * @param {number} latitude - City latitude
 * @param {number} longitude - City longitude
 * @returns {Promise} Weather data
 */
async function getWeatherData(latitude, longitude) {
  try {
    const response = await axios.get(WEATHER_API, {
      params: {
        latitude: latitude,
        longitude: longitude,
        current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
        temperature_unit: 'celsius'
      }
    });

    return response.data.current;
  } catch (error) {
    throw new Error('Unable to fetch weather data. Please check your internet connection.');
  }
}

/**
 * Fetch weather data for a given city
 * @param {string} city - City name
 * @returns {Promise} Weather data
 */
async function getWeather(city) {
  const geoData = await getCoordinates(city);
  const weatherData = await getWeatherData(geoData.latitude, geoData.longitude);
  
  return {
    city: geoData.name,
    country: geoData.country,
    latitude: geoData.latitude,
    longitude: geoData.longitude,
    weather: weatherData
  };
}

/**
 * Get weather description based on WMO code
 * @param {number} code - WMO weather code
 * @returns {string} Weather description
 */
function getWeatherDescription(code) {
  const weatherCodes = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return weatherCodes[code] || 'Unknown';
}

/**
 * Display weather information in a formatted way
 * @param {object} data - Weather data object
 */
function displayWeather(data) {
  const temperature = data.weather.temperature_2m;
  const humidity = data.weather.relative_humidity_2m;
  const windSpeed = data.weather.wind_speed_10m;
  const weatherCode = data.weather.weather_code;
  const description = getWeatherDescription(weatherCode);

  console.log('\n╔════════════════════════════════════════╗');
  console.log(`║ Weather for ${padRight(data.city + ', ' + data.country, 34)} ║`);
  console.log('╠════════════════════════════════════════╣');
  console.log(`║ Temperature: ${padRight(temperature + '°C', 25)} ║`);
  console.log(`║ Condition: ${padRight(description, 28)} ║`);
  console.log(`║ Humidity: ${padRight(humidity + '%', 28)} ║`);
  console.log(`║ Wind Speed: ${padRight(windSpeed + ' km/h', 26)} ║`);
  console.log('╚════════════════════════════════════════╝\n');
}

/**
 * Pad string to the right
 * @param {string} str - String to pad
 * @param {number} length - Desired length
 * @returns {string} Padded string
 */
function padRight(str, length) {
  return str + ' '.repeat(Math.max(0, length - str.length));
}

module.exports = {
  getWeather,
  displayWeather
};

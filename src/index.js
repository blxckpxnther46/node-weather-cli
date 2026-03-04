#!/usr/bin/env node

const weather = require('./weather');

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Usage: weather <city>');
  console.log('Example: weather London');
  process.exit(1);
}

const city = args.join(' ');

weather
  .getWeather(city)
  .then((data) => {
    weather.displayWeather(data);
  })
  .catch((error) => {
    console.error('Error:', error.message);
    process.exit(1);
  });

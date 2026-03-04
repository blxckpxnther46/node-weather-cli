# Node.js Weather CLI

A simple command-line application that fetches and displays weather information for any city.

## Features

- Fetch real-time weather data
- Display temperature, "feels like" temperature, humidity, and wind speed
- Support for cities worldwide
- Formatted, easy-to-read output
- Error handling for invalid cities and network issues

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd node-weather-cli
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Run the CLI with a city name:

```bash
npm start London
npm start "New York"
npm start Paris
```

Or if installed globally:

```bash
weather Tokyo
weather "São Paulo"
```

## Examples

```bash
$ npm start London
╔════════════════════════════════════════╗
║ Weather for London, United Kingdom     ║
╠════════════════════════════════════════╣
║ Temperature: 7°C                       ║
║ Condition: Overcast                    ║
║ Humidity: 90%                          ║
║ Wind Speed: 11.2 km/h                  ║
╚════════════════════════════════════════╝
```

## API

This application uses the free [Open-Meteo](https://open-meteo.com) API to fetch weather data. No API key is required.

- Geocoding API: Converts city names to coordinates
- Weather API: Fetches current weather conditions

## Requirements

- Node.js (v12 or higher)
- npm

## Contributing

Feel free to fork, modify, and improve this project!

## License

MIT License

# Weather Proxy API

A RESTful API built with Node.js and Express that fetches real-time weather data from OpenWeatherMap and serves it cleanly to users.

## Tech Stack
- Node.js
- Express.js
- Axios
- OpenWeatherMap API

## Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/weather/:city | Get current weather for a city |

## Example Response
```json
{
    "success": true,
    "city": "London",
    "temperature": 18,
    "description": "clear sky"
}
```

## Setup

```bash
npm install
node index.js
```

Add to `.env`:

WEATHER_API_KEY=your_openweathermap_api_key

Server runs on `http://localhost:3000`
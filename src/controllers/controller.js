import axios from "axios";
const fetchWeatherData = async (req, res) => {
  try {
    const city = req.params.city;
    const apiKey = process.env.OPEN_WEATHER_API_KEY;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(apiUrl);
    const weatherData = response.data;

    return res.status(200).json({
      success: true,
      city: weatherData.name,
      temperature: weatherData.main.temp,
      description: weatherData.weather[0].description,
    });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error fetching weather data",
      error: error.message,
    });
  }
};

export { fetchWeatherData };

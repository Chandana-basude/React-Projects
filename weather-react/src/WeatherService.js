
import axios from 'axios';

const API_KEY = '02775da3e4021e4c2b08f840deab9613'; // Replace with your OpenWeatherMap API key

const getWeatherData = async (city) => {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await axios.get(url);
    return response.data;
};

export default getWeatherData;

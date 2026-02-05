const express = require('express');

const server = express();
require('dotenv').config();
const axios=require('axios');
server.get('/api/weather', async (req,res)=>{
    const city = req.query.city;
    const apiKey = process.env.WEATHER_API_KEY;
    try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`);
        res.json(response.data);
    } catch (error) {
    console.error(error.response ? error.response.data : error.message); // This prints the SPECIFIC reason
    res.status(500).json({ error: "Failed to fetch weather data" });
}
})
server.listen(5000,()=>{
    console.log('Server is running on port 5000');
})
const express = require('express');
const app = express();
const PORT = 4000;

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

const mockData = {
  london: {
    location: 'London',
    temperature: '18°C',
    condition: 'Sunny',
    humidity: '60%',
    wind: '10 km/h',
    source: 'Mocked by mock-server.js'
  },
  berlin: {
    location: 'Berlin',
    temperature: '20°C',
    condition: 'Rainy',
    humidity: '55%',
    wind: '12 km/h',
    source: 'Mocked by mock-server.js'
  },
  paris: {
    location: 'Paris',
    temperature: '22°C',
    condition: 'Windy',
    humidity: '65%',
    wind: '8 km/h',
    source: 'Mocked by mock-server.js'
  },
  rome: {
    location: 'Rome',
    temperature: '25°C',
    condition: 'Foggy',
    humidity: '50%',
    wind: '15 km/h',
    source: 'Mocked by mock-server.js'
  }
};

app.get('/search', (req, res) => {
  const location = req.query.location ? req.query.location.toLowerCase() : '';
  const data = mockData[location] || {
    location: req.query.location || 'Unknown',
    temperature: 'N/A',
    condition: 'N/A',
    humidity: 'N/A',
    wind: 'N/A',
    source: 'Mocked by mock-server.js (unknown location)'
  };
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Mock weather server running at http://localhost:${PORT}`);
}); 
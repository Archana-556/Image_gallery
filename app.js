

const express = require('express');
const https = require('https');
const path = require('path');

const app = express();
const PORT = 3000;
const PEXELS_API_KEY = 'zEGRT1yalNa3kDCnsiqGxQKhr3ePkD5wF0MvZQOCQE1W54lAqCpdaBKw'; // Replace this

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/search', (req, res) => {
  const { query } = req.body;

  const options = {
    hostname: 'api.pexels.com',
    path: `/v1/search?query=${encodeURIComponent(query)}&per_page=50`,
    method: 'GET',
    headers: {
      Authorization: PEXELS_API_KEY
    }
  };

  const apiReq = https.request(options, apiRes => {
    let data = '';
  

    apiRes.on('data', chunk => { data += chunk; });
    apiRes.on('end', () => {
      try {
        const parsed = JSON.parse(data);
        const images = parsed.photos.map(photo => photo.src.medium);
        res.json({ images });
      } catch (err) {
        res.status(500).json({ error: 'Failed to parse API response' });
      }
    });
  });

  apiReq.on('error', err => {
    res.status(500).json({ error: 'Request failed' });
  });

  apiReq.end();
});
  
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


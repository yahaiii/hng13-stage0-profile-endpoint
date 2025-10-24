require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Basic rate limiting: 100 requests per 15 minutes per IP
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false
  })
);

// Helper to fetch cat fact with timeout and error handling
async function fetchCatFact(timeout = 2000) {
  try {
    const res = await axios.get('https://catfact.ninja/fact', { timeout });
    if (res && res.data && res.data.fact) return res.data.fact;
    throw new Error('Unexpected response shape from Cat Facts API');
  } catch (err) {
    console.error('Error fetching cat fact:', err.message);
    return null;
  }
}

app.get('/me', async (req, res) => {
  const email = process.env.EMAIL || 'y.aluke0002@miva.edu.ng';
  const name = process.env.FULL_NAME || 'Yahaya Aluke';
  const stack = process.env.STACK || 'Node.js/Express';

  const timestamp = new Date().toISOString();

  const fact = await fetchCatFact(2000);
  const finalFact = fact || 'Could not fetch a cat fact at this time.';

  const payload = {
    status: 'success',
    user: {
      email,
      name,
      stack
    },
    timestamp,
    fact: finalFact
  };

  res.setHeader('Content-Type', 'application/json');
  return res.status(200).json(payload);
});

// basic health
app.get('/', (req, res) => res.send('OK'));

// Export the app for use in tests and server launcher
module.exports = app;

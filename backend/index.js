const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Simple session placeholder for OAuth flows (not production-ready)
const session = require('cookie-session');
app.use(session({ name: 'session', keys: [process.env.SESSION_KEY || 'devkey'] }));

// Routes
app.use('/auth', require(path.join(__dirname, 'routes', 'oauth')));
app.use('/api', require(path.join(__dirname, 'routes', 'api')));

app.get('/', (req, res) => {
  res.json({ message: 'YouTube Dashboard backend running' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));

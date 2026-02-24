const express = require('express');
const router = express.Router();
const querystring = require('querystring');

// Placeholder: redirect users to Google OAuth consent screen
router.get('/google', (req, res) => {
  const params = querystring.stringify({
    client_id: process.env.GOOGLE_CLIENT_ID || 'YOUR_CLIENT_ID',
    redirect_uri: process.env.GOOGLE_REDIRECT_URI || 'http://localhost:4000/auth/google/callback',
    response_type: 'code',
    scope: [
      'https://www.googleapis.com/auth/youtube.upload',
      'https://www.googleapis.com/auth/youtube',
      'https://www.googleapis.com/auth/yt-analytics.readonly',
      'openid',
      'email',
      'profile'
    ].join(' '),
    access_type: 'offline',
    prompt: 'consent'
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
});

// Placeholder callback: exchange code for token (needs implementation)
router.get('/google/callback', (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).send('Missing code');
  // TODO: exchange code for tokens and store refresh_token securely
  req.session.oauthCode = code;
  res.send('Received code. Implement token exchange in backend/services/youtube.js');
});

module.exports = router;

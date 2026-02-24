const express = require('express');
const router = express.Router();

// Sample accounts listing (placeholder)
router.get('/accounts', (req, res) => {
  // In real implementation, fetch from DB
  res.json([
    { id: 'acct-1', channelTitle: 'Channel A', linkedAt: new Date() },
    { id: 'acct-2', channelTitle: 'Channel B', linkedAt: new Date() }
  ]);
});

// Upload placeholder: accepts metadata, returns job id
router.post('/upload', (req, res) => {
  const { accountId, title } = req.body;
  if (!accountId || !title) return res.status(400).json({ error: 'accountId and title required' });
  // TODO: enqueue resumable upload job
  res.json({ jobId: 'job-' + Date.now(), status: 'queued' });
});

// Simple analytics placeholder
router.get('/analytics/:videoId', (req, res) => {
  const videoId = req.params.videoId;
  // TODO: call YouTube Analytics API and aggregate
  res.json({ videoId, views: Math.floor(Math.random() * 1000), likes: Math.floor(Math.random() * 200) });
});

module.exports = router;

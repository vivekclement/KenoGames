const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Set proper MIME types for HTML files
app.use((req, res, next) => {
  if (req.path.endsWith('.html')) {
    res.setHeader('Content-Type', 'text/html');
  }
  next();
});

// Routes for each game
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/tic-tac-toe', (req, res) => {
  res.sendFile(path.join(__dirname, 'tic-tac-toe.html'));
});

app.get('/bubble-shooter', (req, res) => {
  res.sendFile(path.join(__dirname, 'bubble-shooter.html'));
});

app.get('/space-shooter', (req, res) => {
  res.sendFile(path.join(__dirname, 'space-shooter.html'));
});

// Handle 404 errors
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`🎮 Game Hub server running on port ${PORT}`);
  console.log(`🌐 Access your games at: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Server shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('🛑 Server shutting down gracefully...');
  process.exit(0);
});
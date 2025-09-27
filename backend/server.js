
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();

// --- Security Middleware ---
// Use Helmet to set various HTTP headers for security
app.use(helmet());

// --- CORS Configuration ---
// Enable CORS for all routes. For a production environment, you might want to restrict this
// to a specific domain, like: app.use(cors({ origin: 'https://your-frontend-domain.com' }));
app.use(cors());

// --- Body Parsers ---
// Parse JSON bodies (as sent by API clients)
app.use(express.json());
// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---
// Example API route
app.get('/api/hello', (req, res) => {
  console.log(`[${new Date().toISOString()}] API /api/hello was called!`);
  res.json({ message: `Hello from the backend! The time is ${new Date().toLocaleTimeString()}` });
});

// --- Static File Serving for Production ---
// Check if the environment is production
if (process.env.NODE_ENV === 'production') {
  // Serve the static files from the React app's build directory
  app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

  // For any other request that doesn't start with /api, serve the React app's index.html file
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
  });
}

// --- Server Initialization ---
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  if (process.env.NODE_ENV === 'production') {
    console.log('Running in production mode.');
    console.log('Serving frontend assets from ../frontend/dist');
  } else {
    console.log('Running in development mode.');
  }
});

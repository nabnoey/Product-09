
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');

const app = express();

const IMAGES_FILE = path.join(__dirname, 'data', 'images.json');

// Ensure the data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Ensure images.json exists and is initialized as an empty array
if (!fs.existsSync(IMAGES_FILE)) {
  fs.writeFileSync(IMAGES_FILE, JSON.stringify([], null, 2), 'utf8');
}

// Helper function to read images from the JSON file
const readImages = () => {
  if (!fs.existsSync(IMAGES_FILE)) {
    return [];
  }
  const data = fs.readFileSync(IMAGES_FILE, 'utf8');
  return JSON.parse(data);
};

// Helper function to write images to the JSON file
const writeImages = (images) => {
  fs.writeFileSync(IMAGES_FILE, JSON.stringify(images, null, 2), 'utf8');
};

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

// API to get all images
app.get('/api/images', (req, res) => {
  try {
    const images = readImages();
    res.json(images);
  } catch (error) {
    console.error('Failed to read images:', error);
    res.status(500).json({ message: 'Error reading images' });
  }
});

// API to add a new image
app.post('/api/images', (req, res) => {
  try {
    const newImage = req.body;
    if (!newImage || !newImage.src || !newImage.alt) {
      return res.status(400).json({ message: 'Image data is incomplete. Requires src and alt.' });
    }
    const images = readImages();
    images.push(newImage);
    writeImages(images);
    res.status(201).json({ message: 'Image added successfully', image: newImage });
  } catch (error) {
    console.error('Failed to add image:', error);
    res.status(500).json({ message: 'Error adding image' });
  }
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

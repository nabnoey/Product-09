
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddImage from './pages/AddImage';
import ImageGallery from './components/ImageGallery'; // Import ImageGallery
import Swal from 'sweetalert2';

const Home = ({ images }) => {
  return (
    <div className="p-8 text-center">
      <h1 className="text-4xl text-blue-900 font-bold mb-4">Welcome to Image Gallery</h1>
      <p className="text-gray-600 mb-6">Upload and view your favorite images with ease.</p>
      <ImageGallery images={images} /> {/* Use ImageGallery component */}
    </div>
  );
};

const App = () => {
  const [images, setImages] = useState([]);

  // Configurable API base for production (Vercel) or relative for dev
  const API_BASE = import.meta.env.VITE_API_BASE || '';

  // Fetch images from backend on component mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/images`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setImages(data);
      } catch (error) {
        console.error("Error fetching images:", error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Failed to load images!',
        });
      }
    };
    fetchImages();
  }, []); // Empty dependency array means this effect runs once on mount

  const handleAddImage = async (newImage) => {
    try {
      const response = await fetch(`${API_BASE}/api/images`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newImage),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();
      setImages((prevImages) => [...prevImages, responseData.image]); // Update state with new image from response
      Swal.fire({
        icon: 'success',
        title: 'Added Successfully!',
        text: 'Your image has been added to the gallery.',
        confirmButtonColor: '#f472b6',
      });
    } catch (error) {
      console.error("Error adding image:", error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Failed to add image!',
      });
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-pink-100 to-rose-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home images={images} />} />
          <Route path="/add-image" element={<AddImage handleAddImage={handleAddImage} />} />
        </Routes>
        <footer className="text-center py-4 text-gray-500 text-sm">
          © 2025 - All rights reserved by Image Gallery
        </footer>
      </div>
    </Router>
  );
};

export default App;


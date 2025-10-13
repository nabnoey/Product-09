import React from 'react';
import ImageCard from './ImageCard';

const ImageGallery = ({ images }) => {
  return (
    <div className="container mx-auto p-4">
      {images.length === 0 ? (
        <p className="text-center text-lg">No images yet. Add some from the "Add Image" page!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <ImageCard key={index} imageUrl={image.src} title={image.alt} author={image.author} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
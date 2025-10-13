import React from 'react';

const ImageCard = ({ imageUrl, title, author }) => {
  return (
    <div className="card w-full text-amber-950 bg-white shadow-xl rounded-lg overflow-hidden">
      <figure>
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-40 sm:h-48 md:h-56 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title pb-2 border-b border-gray-200">{title}</h2>
        <p className="pt-2">By: {author}</p>
      </div>
    </div>
  );
};

export default ImageCard;

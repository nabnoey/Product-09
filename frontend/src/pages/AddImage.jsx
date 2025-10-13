import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const AddImage = ({ handleAddImage }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (imageUrl && title && author) {
      handleAddImage({ src: imageUrl, alt: title, author });

      // popup สำเร็จ 💕
      Swal.fire({
        title: '✨ Added Successfully!',
        text: 'Your image has been added to the gallery.',
        icon: 'success',
        confirmButtonColor: '#ec4899',
        confirmButtonText: 'OK',
      }).then(() => {
        setImageUrl('');
        setTitle('');
        setAuthor('');
        navigate('/');
      });
    } else {
      // popup กรอกไม่ครบ 🫣
      Swal.fire({
        title: 'Oops!',
        text: 'Please fill in all fields before submitting.',
        icon: 'warning',
        confirmButtonColor: '#f87171',
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 p-6">
      <div className="card w-full max-w-md shadow-xl bg-white/70 backdrop-blur-md border border-pink-200">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center text-pink-600 mb-4">
            Add New Image
          </h2>

          <form onSubmit={handleSubmit} className="form-control gap-4">
            <label className="label">
              <span className="label-text font-medium text-gray-700">Image URL</span>
            </label>
            <input
              type="text"
              placeholder="Enter image URL"
              className="input input-bordered w-full focus:border-pink-400 focus:ring focus:ring-pink-200"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />

            <label className="label">
              <span className="label-text font-medium text-gray-700">Title</span>
            </label>
            <input
              type="text"
              placeholder="Enter image title"
              className="input input-bordered w-full focus:border-pink-400 focus:ring focus:ring-pink-200"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="label">
              <span className="label-text font-medium text-gray-700">Author</span>
            </label>
            <input
              type="text"
              placeholder="Enter author name"
              className="input input-bordered w-full focus:border-pink-400 focus:ring focus:ring-pink-200"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            <button
              type="submit"
              className="btn btn-primary mt-6 bg-pink-500 hover:bg-pink-600 border-none text-white"
            >
              💾 Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddImage;

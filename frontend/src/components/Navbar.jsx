import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <div className="navbar bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 shadow-lg sticky top-0 z-50">
      <div className="flex-1">
        <Link
          to="/"
          className="btn btn-ghost normal-case text-2xl font-bold text-white drop-shadow-md hover:scale-105 transition-transform duration-200"
        >
          Image Gallery
        </Link>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link
              to="/"
              className={`px-6 py-3 rounded-lg font-medium text-white transition-all duration-200 min-w-[120px] text-center ${
                location.pathname === '/'
                  ? 'bg-white/30 backdrop-blur-md shadow-sm'
                  : 'hover:bg-white/20'
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/add-image"
              className={`px-6 py-3 rounded-lg font-medium text-white transition-all duration-200 min-w-[140px] text-center ${
                location.pathname === '/add-image'
                  ? 'bg-white/30 backdrop-blur-md shadow-sm'
                  : 'hover:bg-white/20'
              }`}
            >
              Add Image
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;

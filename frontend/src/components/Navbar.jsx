import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navLinkBase =
    'px-4 py-2 rounded-lg font-medium text-white transition-all duration-200 text-center';
  const isActive = (path) =>
    location.pathname === path
      ? 'bg-white/30 backdrop-blur-md shadow-sm'
      : 'hover:bg-white/20';

  return (
    <div className="navbar bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 shadow-lg sticky top-0 z-50">
      <div className="navbar-start">
        {/* Mobile menu button */}
        <button
          className="btn btn-ghost text-white lg:hidden"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
          </svg>
        </button>

        <Link
          to="/"
          className="btn btn-ghost normal-case text-2xl font-bold text-white drop-shadow-md hover:scale-105 transition-transform duration-200"
        >
          Image Gallery
        </Link>
      </div>

      {/* Desktop menu */}
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link to="/" className={`${navLinkBase} ${isActive('/')}`}>Home</Link>
          </li>
          <li>
            <Link to="/add-image" className={`${navLinkBase} ${isActive('/add-image')}`}>Add Image</Link>
          </li>
        </ul>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full bg-pink-400/95 backdrop-blur-md shadow-md lg:hidden">
          <ul className="menu p-3 gap-2">
            <li>
              <Link to="/" className={`${navLinkBase} ${isActive('/')}`} onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/add-image" className={`${navLinkBase} ${isActive('/add-image')}`} onClick={() => setOpen(false)}>
                Add Image
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;


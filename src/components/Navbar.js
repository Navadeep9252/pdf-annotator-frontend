import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          PDF Annotator
        </Link>
        
        <div className="nav-links">
          {currentUser ? (
            <>
              <Link to="/">My Library</Link>
              <Link to="/upload">Upload</Link>
              <span className="nav-user">Hello, {currentUser.name}</span>
              <button onClick={logout} className="btn-link">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
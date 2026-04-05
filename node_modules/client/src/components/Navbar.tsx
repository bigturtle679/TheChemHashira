import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/about.png';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logoutHandler = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-primary shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center text-2xl font-bold text-white">
            <img src={logo} alt="TheChemHashira Logo" className="h-8 w-8 mr-2" />
            TheChemHashira
          </Link>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-white hover:text-secondary">Home</Link>
            <Link to="/about" className="text-white hover:text-secondary">About</Link>
            <Link to="/community" className="text-white hover:text-secondary">Community</Link>
            <Link to="/natural-alternatives" className="text-white hover:text-secondary">Alternatives</Link>
            <Link to="/contact" className="text-white hover:text-secondary">Contact</Link>
            {token ? (
              <button onClick={logoutHandler} className="bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-accent transition duration-300">
                Logout
              </button>
            ) : (
              <Link to="/login" className="bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-accent transition duration-300">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

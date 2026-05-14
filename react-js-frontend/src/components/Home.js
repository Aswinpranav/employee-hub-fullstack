import React, { useEffect } from 'react';
import { Card, CardImg, CardImgOverlay, CardText } from 'reactstrap';

const Home = () => {
  useEffect(() => {
    document.title = "Home";
  }, []);
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '30vh' }}>
      <div className="text-center p-5 rounded" style={{ 
        background: 'rgba(255, 255, 255, 0.15)', 
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.3)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
        maxWidth: '800px',
        color: 'white'
      }}>
        <h1 className="display-4 fw-bold mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.4)' }}>
          Welcome to Employee Hub
        </h1>
        <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
          Manage your workforce effortlessly. View all employees, find specific ones, add new members, and manage profiles with our modern platform.
        </p>
      </div>
    </div>
  );
};

export default Home;
import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './Componant.css'; // Contains your grid CSS

function Layout({ children }) {
  return (
    <div className="grid-container">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}

export default Layout;

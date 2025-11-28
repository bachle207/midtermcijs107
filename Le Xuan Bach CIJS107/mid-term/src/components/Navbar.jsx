import React from 'react';

function Navbar() {
  return (
    <header className="header">
      <div className="logo">Anonime</div>
      
      <nav className="nav-links">
        <a href="/" className="active">Home</a> 
        <a href="/list">List anime</a>
      </nav>
      
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search anime or movie" 
        />
      </div>
    </header>
  );
}

export default Navbar;
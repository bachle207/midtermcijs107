import React from 'react';

function Banner({ movie }) {

  const bannerStyle = {
    backgroundImage: `url(${movie.bannerImage})`, 
  };

  return (
    <section className="explore-section">
      <h2>Explore</h2>
      <p>What are you gonna watch today ?</p>
      
      <div className="movie-banner" style={bannerStyle}>
        <div className="movie-content">
          <h1 className="movie-title">{movie.movieName}</h1> 
          <p className="movie-description">
            {movie.description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Banner;
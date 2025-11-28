import React from 'react';
import { moviesData } from '../data/movies'; 

function AnimeCard({ anime, onMovieSelect }) {
  const handleClick = (e) => {
    e.preventDefault(); 
    onMovieSelect(anime);
  };

  return (
    <a href={`/anime/${anime.id}`} className="anime-card" onClick={handleClick}>
      <div className="card-image-container">
        <img src={anime.image} alt={anime.movieName} className="card-image" />       
        <div className="card-info-overlay"> 
          <div className="card-episode">Episode: {anime.episode}</div>
          <div className="card-title">{anime.movieName}</div> 
        </div>
      </div>
    </a>
  );
}

function NewRelease({ movies, onMovieClick }) {
    const releaseData = movies.slice(1); 

    return (
        <section className="new-release-section">
            <h2>New Release</h2>
            
            <div className="card-grid">
                {releaseData.map(anime => (
                    <AnimeCard 
                        key={anime.id} 
                        anime={anime} 
                        onMovieSelect={onMovieClick} 
                    />
                ))}
            </div>
        </section>
    );
}

export default NewRelease;
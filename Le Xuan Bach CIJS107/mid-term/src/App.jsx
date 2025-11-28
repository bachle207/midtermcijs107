import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Banner from './components/Banner.jsx';
import NewRelease from './components/NewRelease.jsx';

import { moviesData, HeroBannerData } from './data/movies'; 

function App() {
  const [currentBannerMovie, setCurrentBannerMovie] = useState(HeroBannerData);
  const handleSelectMovie = (movie) => {
    setCurrentBannerMovie(movie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar /> 
      <main>
        <Banner movie={currentBannerMovie} />
        <NewRelease 
          movies={moviesData} 
          onMovieClick={handleSelectMovie} 
        />
      </main>
    </>
  );
}

export default App;
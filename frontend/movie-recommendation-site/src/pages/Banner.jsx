import React, { useState, useEffect } from "react";
import "./banner.css";
import MovieService from "../services/movieService";
import MovieContent from "../components/MovieContent";
import MovieDate from "../components/MovieDate";
import PlayBtn from "../components/PlayBtn";
import MovieSwiper from "../components/MovieSwiper";

function Banner({ onRecommendations }) {
  console.log("Banner Page");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const result = await MovieService.getMovies();
        setMovies(Array.isArray(result?.data) ? result.data : []);
      } catch (error) {
        console.error(error);  // Log errors
        // Optionally, display an error message to the user
      }
    };

    fetchMovies();
  }, []);
  const handleSlideChange = async (id) => {
    // Deep cloning to avoid direct mutations
    const updatedMovies = JSON.parse(JSON.stringify(movies));
      
    // Update movies array with the active movie using deep cloning
    updatedMovies.forEach(movie => {
      movie.active = movie.id === id ? true : false;
      
    });
    
    setMovies(updatedMovies);
  
    const activeMovie = updatedMovies.find(movie => movie.id === id);
    console.log("active movie: ", activeMovie);
    if (activeMovie) {
      try {
        const response = await MovieService.postMovies(activeMovie);
        console.log("Movie posted successfully:", response);
        if (onRecommendations && Array.isArray(response?.recommendations)) {
          onRecommendations(response.recommendations);
        }
      } catch (error) {
        console.error("Error posting movie:", error);
      }
      
    }
  };
  

  return (
    
    <div className="banner">
      {movies && movies.length > 0 ? (
        movies.slice(0, 20).map((movie) => (
          <div key={movie.id} className="movie">
            <img 

              src={movie.poster_path} 
              alt="Background Image"

              className={`bgImg ${movie.active ? 'active' : ''}`}
            />
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-6 col-md-12">
                  <MovieContent movie={movie}/>
                </div>
                <div className="col-lg-6 col-md-12">
                  <MovieDate movie={movie}/>
                  <PlayBtn movie={movie}/>
                </div>
              </div>
            </div>
          </div>
          
        ))
      ) : (
        <p>No movies available</p>
      )}

      {movies && movies.length > 0 && (
        <MovieSwiper slides={movies} slideChange={handleSlideChange} />
      )}
    </div>
  );
}


export default Banner;

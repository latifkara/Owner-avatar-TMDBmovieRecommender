import React, { useState, useEffect } from "react";
import "./banner.css";
import MovieService from "../services/movieService";
import MovieContent from "../components/MovieContent";
import MovieDate from "../components/MovieDate";
import PlayBtn from "../components/PlayBtn";
import MovieSwiper from "../components/MovieSwiper";

function Banner() {
  console.log("Banner Page");
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    let movieService = new MovieService();
    movieService
      .getMovies()
      .then((result) => setMovies(result.data), console.log("movies use affect:", movies))
      .catch((error) => console.log(error));
  }, []);


  const handleSlideChange = async (id) => {
    console.log("movie :: ",movies);
    let movieService = new MovieService();
  
    // Update movies array with the active movie
    const newMovies = movies.slice(0, 20).map((movie) => {
      movie.active = movie.id === id;
      return movie;
    });
    
    setMovies(newMovies);
    console.log("movie in view:", movies)
    const activeMovie = newMovies.find((movie) => movie.id === id);

    if (activeMovie) {
      try {
        console.log("Movie: ",activeMovie);
        const response = await movieService.postMovies(activeMovie);
      } catch (error) {
        console.error("Error posting movie:", error);
      }
    }
  }

  return (
    <div className="banner">
      {movies &&
        movies.length > 0 &&
        movies.slice(0, 20).map((movie) => (
          <div className="movie">
            <img src={movie.poster_path} alt="Background Image" className={`bgImg ${movie.active ? 'active':undefined}`}/>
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
        ))}

      {movies && movies.length > 0 && (
        <MovieSwiper slides={movies} slideChange={handleSlideChange} />
      )}
    </div>
  );
}

export default Banner;

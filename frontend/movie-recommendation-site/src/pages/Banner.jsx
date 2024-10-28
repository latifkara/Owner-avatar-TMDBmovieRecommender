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
      .then((result) => setMovies(result.data))
      .catch((error) => console.log(error));
  }, []);

  const hangleSlideChange = async (id) => {
    console.log(id);
    let movieService = new MovieService();
    const newMovies = movies.slice(0, 20).map(movie=>{
      movie.active = false;
      if (movie.id===id) {
        movie.active = true;
        movieService.getMovies(movie);

      }
      return movie;
    });
    setMovies(newMovies);
  };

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
        <MovieSwiper slides={movies} slideChange={hangleSlideChange} />
      )}
    </div>
  );
}

export default Banner;

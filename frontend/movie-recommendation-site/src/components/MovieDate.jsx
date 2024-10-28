import React from "react";
import './movieContent.css'

function MovieDate({movie}) {
  console.log("date active "+movie.release_date);
  return (
    <div className={`date ${movie.active ? 'active':undefined}`}>
      <h2>{movie.release_date}</h2>
    </div>
  );
}

export default MovieDate;

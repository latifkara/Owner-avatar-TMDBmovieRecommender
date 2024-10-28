import React from "react";
import titleImg from '../images/mission-impossible-720x340.png'
import Button from "./Button";


function MovieContent({ movie }) {
  return (
    <div className={`content ${movie.active ? 'active':undefined}`}>
      <h4>
        <span>{movie.release_date}</span>
        <span>{movie.title}</span>
        <span>{[...movie.genres]}</span>
      </h4>
      <p>
        {movie.overview}
      </p>
      <div className="button">
        <Button icon={<ion-icon name="bookmark-outline"></ion-icon>}
        name='Book'
        color='#ff3700'
        bgColor='#ffffff'
        />
        <Button icon={<ion-icon name="add-outline"></ion-icon>}
        name='Add'
        />
          
      </div>
    </div>
  );
}

export default MovieContent;

import React from "react";
import "./schedule.css";

function Schedule({ recommendations = [] }) {
  return (
    <section id="schedule" className="schedule">
      <div className="container-fluid">
        <div className="row">
          <h4 className="section-title">Recommendation for you</h4>
        </div>
        <div className="row">
          <div className="filters">
            <p>Filters</p>
          </div>
          <div className="row mt-5">
            {recommendations.length === 0 ? (
              <p>Select a movie in the slider to get recommendations.</p>
            ) : (
              recommendations.map((movie) => (
                <div key={movie.id} className="col-lg-2 col-md-4 col-sm-6 mb-4">
                  <div className="recommendation-card">
                    <img src={movie.poster_path} alt={movie.title} className="img-fluid" />
                    <p className="mt-2 mb-0">{movie.title}</p>
                    <small>{movie.genres.split("|").join(", ")}</small>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Schedule;

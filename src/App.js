import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data));
  }, []);

  const loadMovie = (id) => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setSelectedMovie(data));
  };

  if (selectedMovie) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>{selectedMovie.title}</h1>

        {Object.keys(selectedMovie).map((key) => (
          <p key={key}>
            <b>{key}:</b> {String(selectedMovie[key])}
          </p>
        ))}

        <button onClick={() => setSelectedMovie(null)}>
          Back to Movies
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movies List</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => loadMovie(movie.id)}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              cursor: "pointer",
            }}
          >
            <h3>{movie.title}</h3>
            <p>{movie.tagline}</p>
            <p>Rating: {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
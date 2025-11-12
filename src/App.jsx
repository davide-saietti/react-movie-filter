/* import { useState } from 'react' */
import "./App.css";
import FilterBar from "./Component/FilterBar";
import FilmCard from "./Component/FilmCard";

function App() {
  const movies = [
    { title: "Inception", genre: "Fantascienza" },
    { title: "Il Padrino", genre: "Thriller" },
    { title: "Titanic", genre: "Romantico" },
    { title: "Batman", genre: "Azione" },
    { title: "Interstellar", genre: "Fantascienza" },
    { title: "Pulp Fiction", genre: "Thriller" },
  ];

  return (
    <>
      <div className="d-flex my-5">
        <FilterBar></FilterBar>
      </div>
   
      <div className="d-flex flex-wrap justify-content-center mx-5">
        {movies.map((movie, index) => (
            <div className="m-3">
              <FilmCard key={index} movie={movie}></FilmCard>
        
      </div>
        ))}
      </div>
    </>
  );
}

export default App;

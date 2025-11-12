import { useEffect, useState } from "react";
import "./App.css";
import FilterBar from "./Component/FilterBar";
import FilmCard from "./Component/FilmCard";
import AddFilm from "./Component/AddFilm";

function App() {
  const movies = [
    { title: "Inception", genre: "Fantascienza" },
    { title: "Il Padrino", genre: "Thriller" },
    { title: "Titanic", genre: "Romantico" },
    { title: "Batman", genre: "Azione" },
    { title: "Interstellar", genre: "Fantascienza" },
    { title: "Pulp Fiction", genre: "Thriller" },
  ];

  const [movieList, setmovieList] = useState(movies);
  const [selectedGenre, setselectedGenre] = useState('')
  const [filteredList, setFilteredList] = useState(movieList)

  const addMovies = (newMovie) => setmovieList([...movieList, newMovie]);

  const generi = movieList.map((movie)=> movie.genre)
  console.log(generi)


  useEffect(() => {
  if (selectedGenre === '') {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredList(movieList);
  } else {
    const filtered = movieList.filter(movie => movie.genre === selectedGenre);
    setFilteredList(filtered);
  }
}, [selectedGenre, movieList]);


  return (
    <>
      <div className="d-flex mt-5">
        <FilterBar></FilterBar>
      </div>
      <div className=" container d-flex my-5">
        <AddFilm addMovies={addMovies}></AddFilm>

        <div className="dropdown align-self-top">
          <button
            className="btn btn-secondary dropdown-toggle"
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
            Dropdown button
          </button>
          <div className="dropdown-menu" aria-labelledby="dropdownMenuButton">
           {
          
           generi.map((genere, index)=>(
               <li key={index} onClick={()=>setselectedGenre(genere)} >
  
               <a className="dropdown-item bg-white" href="#">
              {genere}
            </a>
               </li>
            

           ))
        
           }
          </div>
        </div>
      </div>

      <div className="d-flex flex-wrap justify-content-center mx-5">
        {filteredList.map((movie, index) => (
          <div className="m-3">
            <FilmCard key={index} movie={movie}></FilmCard>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

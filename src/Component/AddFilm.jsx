import { useState } from "react";

export default function AddFilm({addMovies}){


   const [Titolo, setTitolo] = useState('')
   const [Genere, setGenere] = useState('')

  const SubmittedValue = (event)=>{
    event.preventDefault();
    const newMovie = {
        title: Titolo,
        genre: Genere
    }
    addMovies(newMovie)

  }


    return(
        <div className="container my-5">
        <form className="d-flex flex-wrap justify-content-center w-25" onSubmit={SubmittedValue}>



          <label for="exampleFormControlInput1" className="form-label">
            Titolo
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="Inserisci qui il titolo"
            onChange={(event) => setTitolo(event.target.value)}
          />

          <label for="exampleFormControlInput1" className="form-label">
            Descrizione
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Inserisci qui il genere del tuo film"
            onChange={(event) => setGenere(event.target.value)}
          />

        <button
          className="btn btn-primary my-3"
          type="submit"
        >
          {" "}
          Invia
        </button>
        </form>
      </div>
    )
}
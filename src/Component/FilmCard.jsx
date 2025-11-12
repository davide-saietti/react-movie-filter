export default function FilmCard({movie}){
    return(
     <div class="card" style={{width: '300px', height: '300px'}}>
  <div class="card-body bg-white d-flex flex-column justify-content-center align-items-center">
    <h5 class="card-title bg-white">{movie.title}</h5>
    <h6 class="card-subtitle mb-2 text-body-secondary bg-white">{movie.genre}</h6>
  </div>
</div>
    )
}
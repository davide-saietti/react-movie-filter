export default function FilterBar({filterDifference}){



    return(
        <div className="container w-25 ">

        <form className="form-inline my-2 d-flex flex-wrap justify-content-center ">
      <input className="form-control" type="search" placeholder={filterDifference} aria-label="Search"/>
      <button className="btn btn-success my-3 " type="submit">Search</button>
    </form>
        </div>
    )
}


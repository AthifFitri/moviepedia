import React, { useEffect, useState } from "react"
import "./movieList2.css"
import { useParams } from "react-router-dom"
import Cards from "../card/card"

const tmdbKey = process.env.REACT_APP_TMDB_KEY

const MovieList2 = () => {

    const [movieList2, setMovieList2] = useState([])
    const { type } = useParams()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        getData()
    }, [type])

    // retrieve data from upcoming movies using themoviedb api
    const getData = () => {
        fetch(`https://api.themoviedb.org/3/movie/${type ? type : "upcoming"}?api_key=${tmdbKey}&language=en-US`)
            .then(res => res.json())
            .then(data => setMovieList2(data.results))
    }

    return (
        <div className="movie__list2">
            <h2 className="list__title">{(type ? type : "COMING SOON ...").toUpperCase()}</h2>
            <div className="list__cards">
                {
                    movieList2.map(movie => (
                        <Cards movie={movie} />
                    ))
                }
            </div>
        </div>
    )
}

export default MovieList2

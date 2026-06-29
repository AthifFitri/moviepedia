import React, { useEffect, useState } from "react"
import "./movieList.css"
import { useParams } from "react-router-dom"
import Cards from "../card/card"

const tmdbKey = process.env.REACT_APP_TMDB_KEY

const MovieList = () => {
  const [movieList, setMovieList] = useState([])
  const { type } = useParams()

  useEffect(() => {
    getData()
  }, [type])

  const getData = () => {
    const apiUrl = `https://api.themoviedb.org/3/movie/${type || "popular"}?api_key=${tmdbKey}&language=en-US`
    fetch(apiUrl)
      .then(res => res.json())
      .then(data => {
        if (data.results) {
          setMovieList(data.results)
        }
      })
      .catch(error => {
        console.log("Error fetching movie data:", error)
      })
  }

  return (
    <div className="movie__list">
      <h2 className="list__title">{(type || "WHAT'S POPULAR").toUpperCase()}</h2>
      <div className="list__cards">
        {movieList.map(movie => (
          <Cards key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieList

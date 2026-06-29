import React, { useState } from "react";
import "./searchMovie.css";
import axios from "axios";
import Cards from "../../components/card/card";

const SearchMovie = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const handleInputChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    setIsFetching(true);

    const options = {
      method: "GET",
      url: "https://api.themoviedb.org/3/search/movie?&include_adult=false&language=en-US&page=1",
      params: { query: searchQuery },
      headers: {
        accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTMxMTUwYjdmZDdiMDM2YjQ5ZjRiM2JjZDEzMDk5YiIsInN1YiI6IjY0OTEyZWRlYzJmZjNkMDBlMmUxZTk2NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MzXHCuAv5P2k6wpNMKiFRQtVzm4W_3w2uCmeLUyA_FQ",
      },
    };

    try {
      const response = await axios.request(options);
      setSearchResults(response.data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <>
      <div>
        {/* Search Input */}
        <div className="searchContainer">
          <input type="text" placeholder="Search movies..." value={searchQuery} onChange={handleInputChange} />
          <button onClick={handleSearch}>Search</button>
        </div>

        {/* Display Search Results */}
        <div className="movie__list">
          {isFetching ? (
            <div style={{ height: "100vh", display: "grid", placeItems: "center", fontSize: "30px" }}>Loading...</div>
          ) : searchResults.length === 0 ? (
            <div style={{ height: "100vh", display: "grid", placeItems: "center", fontSize: "30px" }}>Search any movie you want</div>
          ) : (
            <div className="list__cards">
              {searchResults.map((movie) => (
                <Cards key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchMovie;

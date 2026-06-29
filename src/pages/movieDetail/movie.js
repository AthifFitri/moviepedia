import React, { useEffect, useState } from "react";
import "./movie.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const tmdbKey = process.env.REACT_APP_TMDB_KEY;
const ytKey = process.env.REACT_APP_YOUTUBE_KEY;
const flickrKey = process.env.REACT_APP_FLICKR_KEY;

const Movie = () => {
  const [currentMovieDetail, setMovie] = useState();
  const { id } = useParams();
  const [cast, setCast] = useState([]);
  const [trailerVideoId, setTrailerVideoId] = useState("");
  const [castImages, setCastImages] = useState([]);

  useEffect(() => {
    getData();
    window.scrollTo(0, 0);
  }, []);

  const getData = () => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${tmdbKey}&language=en-US`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${tmdbKey}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.cast && data.cast.length > 0) {
              setCast(data.cast.slice(0, 10)); // Slice first 10 cast members
              renderCastImages(data.cast.slice(0, 10));
            }
          });

        // Get movie trailer
        searchMovieTrailer(data.original_title);
      });
  };

  const searchMovieTrailer = async (movieTitle) => {
    try {
      const response = await axios.get("https://www.googleapis.com/youtube/v3/search", {
        params: {
          q: `${movieTitle} official trailer`,
          part: "snippet",
          maxResults: 1,
          key: ytKey,
        },
      });

      const trailerVideoId = response.data.items[0].id.videoId;
      setTrailerVideoId(trailerVideoId);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCastImage = async (name) => {
    try {
      const response = await axios.get("https://api.flickr.com/services/rest", {
        params: {
          method: "flickr.photos.search",
          api_key: flickrKey,
          format: "json",
          nojsoncallback: 1,
          text: name,
          sort: "relevance",
          per_page: 1,
        },
      });

      const photo = response.data.photos.photo[0];
      if (photo) {
        const imageUrl = `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_m.jpg`;
        return imageUrl;
      }
    } catch (error) {
      console.error(error);
    }

    return null;
  };

  const renderCastImages = async (castData) => {
    const castImagePromises = castData.map(async (actor) => {
      const imageUrl = await fetchCastImage(actor.name);
      return { imageUrl, name: actor.name, character: actor.character };
    });

    const castImages = await Promise.all(castImagePromises);
    setCastImages(castImages);
  };

  const renderCast = () => {
    if (castImages.length === 0) {
      return <p>Loading cast images...</p>;
    }

    return castImages.map((castImage) => (
      <div className="cast__image" key={castImage.name}>
        {castImage.imageUrl ? (
          <img src={castImage.imageUrl} alt="Cast" />
        ) : (
          <div className="no-image">
            <p>No Image</p>
          </div>
        )}
        <p>{castImage.name}</p>
        <p className="character">{castImage.character}</p>
      </div>
    ));
  };

  const renderCastList = () => {
    if (cast.length === 0) {
      return <p>No cast members found.</p>;
    }

    return <div className="cast__images">{renderCast()}</div>;
  };

  return (
    <div className="movie">
      <div className="movie__intro">
        <img className="movie__backdrop" src={`https://image.tmdb.org/t/p/original${currentMovieDetail ? currentMovieDetail.backdrop_path : ""}`} alt="Backdrop" />
      </div>

      <div className="movie__detail">
        <div className="movie__detailLeft">
          <div className="movie__posterBox">
            <img className="movie__poster" src={`https://image.tmdb.org/t/p/original${currentMovieDetail ? currentMovieDetail.poster_path : ""}`} alt="Poster" />
          </div>
        </div>

        <div className="movie__detailRight">
          <div className="movie__detailRightTop">
            <div className="movie__name">{currentMovieDetail ? currentMovieDetail.original_title : ""}</div>
            <div className="movie__tagline">{currentMovieDetail ? currentMovieDetail.tagline : ""}</div>
            <div className="movie__rating">
              {currentMovieDetail ? currentMovieDetail.vote_average : ""} <i className="fas fa-star" />
              <span className="movie__voteCount">{currentMovieDetail ? "(" + currentMovieDetail.vote_count + ") votes" : ""}</span>
            </div>
            <div className="movie__runtime">{currentMovieDetail ? currentMovieDetail.runtime + " mins" : ""}</div>
            <div className="movie__releaseDate">{currentMovieDetail ? "Release date: " + currentMovieDetail.release_date : ""}</div>
            <div className="movie__genres">
              {currentMovieDetail && currentMovieDetail.genres
                ? currentMovieDetail.genres.map((genre) => (
                  <span className="movie__genre" key={genre.id}>
                    {genre.name}
                  </span>
                ))
                : ""}
            </div>
          </div>
          <br />
          <div className="movie__detailRightBottom">
            <div className="synopsisText">Synopsis</div>
            <div>{currentMovieDetail ? currentMovieDetail.overview : ""}</div>
          </div>
        </div>
      </div>

      <div className="trailer">
        <h2>Trailer</h2>
        {trailerVideoId && (
          <div className="trailer__player">
            <iframe title="Movie Trailer" width="600" height="350" src={`https://www.youtube.com/embed/${trailerVideoId}`} frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
          </div>
        )}
      </div>
      <br />
      <br />
      <div className="titlecast">
        <h2>Cast</h2>
        <br />
      </div>

      {renderCastList()}
    </div>
  );
};

export default Movie;

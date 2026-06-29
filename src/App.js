import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from './components/header/Header';
import Home from './pages/home/home';
import SearchMovie from './pages/search/searchMovie';
import MovieList from './components/movieList/movieList';
import MovieList2 from './components/movieList2/movieList2';
import Movie from './pages/movieDetail/movie';
import Footer from "././components/footer/Footer";

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route index element={<Home />}></Route>
          <Route path="search/searchMovie" element={<SearchMovie />}></Route>
          <Route path="movie/:id" element={<Movie />}></Route>
          <Route path="movies/:type" element={<MovieList />}></Route>
          <Route path="movies/:type2" element={<MovieList2 />}></Route>
          <Route path="/*" element={<h1>Error Page</h1>}></Route>
        </Routes>
      </Router>
      <Footer />
    </div>
  );
}

export default App;
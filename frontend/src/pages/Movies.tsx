import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MovieRow from '../components/MovieRow';
import * as moviesService from '../services/moviesService';
import { useProfile } from '../context/ProfileContext';

const Movies = () => {
  const { activeProfile } = useProfile();
  const isKids = activeProfile?.isKids || false;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 pb-16">
        <h1 className="text-white text-2xl md:text-3xl font-bold mb-6 px-4 md:px-12">Movies</h1>

        {isKids ? (
          <>
            <MovieRow title="Popular for Kids" fetchMovies={() => moviesService.getPopularMovies(1, true)} />
            <MovieRow title="Animation" fetchMovies={() => moviesService.getMoviesByGenre(16, 1, true)} />
            <MovieRow title="Family" fetchMovies={() => moviesService.getMoviesByGenre(10751, 1, true)} />
          </>
        ) : (
          <>
            <MovieRow title="Popular Movies" fetchMovies={() => moviesService.getPopularMovies(1)} />
            <MovieRow title="Now Playing" fetchMovies={() => moviesService.getNowPlayingMovies(1)} />
            <MovieRow title="Action" fetchMovies={() => moviesService.getMoviesByGenre(28, 1)} />
            <MovieRow title="Comedy" fetchMovies={() => moviesService.getMoviesByGenre(35, 1)} />
            <MovieRow title="Horror" fetchMovies={() => moviesService.getMoviesByGenre(27, 1)} />
            <MovieRow title="Romance" fetchMovies={() => moviesService.getMoviesByGenre(10749, 1)} />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Movies;
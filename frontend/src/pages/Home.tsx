import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import * as moviesService from '../services/moviesService';
import * as recommendationsService from '../services/recommendationsService';
import { useProfile } from '../context/ProfileContext';
import type { Movie } from '../types';

const Home = () => {
  const { activeProfile } = useProfile();
  const isKids = activeProfile?.isKids || false;

  const fetchRecommendations = async (): Promise<{ results: Movie[] }> => {
    if (!activeProfile || isKids) return { results: [] };
    const data = await recommendationsService.getRecommendations(activeProfile._id);
    const mapped: Movie[] = data.results.map((r) => ({
      id: r.id,
      title: r.title,
      overview: r.overview || '',
      poster_path: r.posterPath,
      backdrop_path: r.backdropPath,
      release_date: '',
      vote_average: r.voteAverage,
      genre_ids: [],
    }));
    return { results: mapped };
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero kidsMode={isKids} />

      <div className="relative -mt-20 z-10 pb-16">
        {isKids ? (
          <>
            <MovieRow
              title="Popular for Kids"
              fetchMovies={() => moviesService.getPopularMovies(1, true)}
            />
            <MovieRow
              title="Animation"
              fetchMovies={() => moviesService.getMoviesByGenre(16, 1, true)}
            />
            <MovieRow
              title="Family"
              fetchMovies={() => moviesService.getMoviesByGenre(10751, 1, true)}
            />
          </>
        ) : (
          <>
            <MovieRow
              title="Recommended For You"
              fetchMovies={fetchRecommendations}
              emptyMessage="Add movies to your watchlist to get personalized recommendations."
            />
            <MovieRow title="Popular on Netflix" fetchMovies={() => moviesService.getPopularMovies(1)} />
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

export default Home;
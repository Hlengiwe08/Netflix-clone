import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Movie, TVShow } from '../types';
import * as moviesService from '../services/moviesService';
import * as tvService from '../services/tvService';
import MovieCard from '../components/MovieCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useProfile } from '../context/ProfileContext';

const KIDS_GENRE_IDS = [16, 10751];

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { activeProfile } = useProfile();
  const isKids = activeProfile?.isKids || false;
  const [movies, setMovies] = useState<Movie[]>([]);
  const [shows, setShows] = useState<TVShow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;

    const load = async () => {
      setLoading(true);
      try {
        const [movieData, tvData] = await Promise.all([
          moviesService.searchMovies(query),
          tvService.searchTV(query),
        ]);

        let movieResults = movieData.results.filter((m) => m.poster_path);
        let tvResults = tvData.results.filter((s) => s.poster_path);

        if (isKids) {
          movieResults = movieResults.filter((m) =>
            m.genre_ids?.some((id) => KIDS_GENRE_IDS.includes(id))
          );
          tvResults = tvResults.filter((s) =>
            s.genre_ids?.some((id) => KIDS_GENRE_IDS.includes(id))
          );
        }

        setMovies(movieResults);
        setShows(tvResults);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [query, isKids]);

  const hasResults = movies.length > 0 || shows.length > 0;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 px-4 md:px-12 pb-16">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">
          {loading ? 'Searching...' : `Results for "${query}"`}
        </h2>

        {!loading && !hasResults && (
          <p className="text-neutral-400">No results found. Try a different search.</p>
        )}

        {movies.length > 0 && (
          <div className="mb-10">
            <h3 className="text-white text-lg font-semibold mb-4">Movies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} variant="grid" mediaType="movie" />
              ))}
            </div>
          </div>
        )}

        {shows.length > 0 && (
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">TV Shows</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {shows.map((show) => (
                <MovieCard key={show.id} movie={show} variant="grid" mediaType="tv" />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default SearchResults;
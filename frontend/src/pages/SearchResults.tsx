import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Movie } from '../types';
import * as moviesService from '../services/moviesService';
import MovieCard from '../components/MovieCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;

    const load = async () => {
      setLoading(true);
      try {
        const data = await moviesService.searchMovies(query);
        setMovies(data.results.filter((m) => m.poster_path));
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [query]);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 px-4 md:px-12">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-6">
          {loading ? 'Searching...' : `Results for "${query}"`}
        </h2>

        {!loading && movies.length === 0 && (
          <p className="text-neutral-400">No results found. Try a different search.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} variant="grid" />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SearchResults;
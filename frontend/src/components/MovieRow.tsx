import { useEffect, useState, useRef } from 'react';
import type { Movie } from '../types';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MovieRowProps {
  title: string;
  fetchMovies: () => Promise<{ results: Movie[] }>;
  emptyMessage?: string;
}

const MovieRow = ({ title, fetchMovies, emptyMessage }: MovieRowProps) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loaded, setLoaded] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMovies();
        setMovies(data.results);
      } catch (err) {
        console.error(`Failed to load row "${title}":`, err);
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    const scrollAmount = 600;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (movies.length === 0) {
    if (!loaded) return null;
    if (!emptyMessage) return null;

    return (
      <div className="mb-8 px-4 md:px-12">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">{title}</h2>
        <p className="text-neutral-400 text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="mb-8 relative group">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-3 px-4 md:px-12">
        {title}
      </h2>

      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition ml-2"
      >
        <ChevronLeft size={24} />
      </button>

      <div
        ref={rowRef}
        className="flex gap-2 overflow-x-scroll scrollbar-hide px-4 md:px-12 scroll-smooth"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition mr-2"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default MovieRow;
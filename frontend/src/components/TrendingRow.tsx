import { useEffect, useState, useRef } from 'react';
import type { Movie } from '../types';
import { ChevronRight } from 'lucide-react';
import * as moviesService from '../services/moviesService';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const TrendingRow = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await moviesService.getPopularMovies(1);
        setMovies(data.results.filter((m) => m.poster_path).slice(0, 10));
      } catch (err) {
        console.error('Failed to load trending row:', err);
      }
    };
    load();
  }, []);

  const scrollRight = () => {
    rowRef.current?.scrollBy({ left: 600, behavior: 'smooth' });
  };

  if (movies.length === 0) return null;

  return (
    <section className="relative px-4 md:px-12 py-12 bg-black">
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-6">Trending Now</h2>

      <div className="relative">
        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth pb-4"
        >
          {movies.map((movie, index) => (
            <div key={movie.id} className="relative flex-shrink-0 flex items-end">
              <span
                className="text-[7rem] md:text-[9rem] font-black text-transparent leading-none select-none"
                style={{ WebkitTextStroke: '3px #4a4a4a' }}
              >
                {index + 1}
              </span>
              <img
                src={`${IMAGE_BASE_URL}/w342${movie.poster_path}`}
                alt={movie.title}
                className="w-32 md:w-40 h-auto rounded shadow-lg -ml-6 md:-ml-8"
              />
            </div>
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full transition"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
};

export default TrendingRow;
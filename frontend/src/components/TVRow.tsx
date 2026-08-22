import { useEffect, useState, useRef } from 'react';
import type { TVShow } from '../types';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TVRowProps {
  title: string;
  fetchShows: () => Promise<{ results: TVShow[] }>;
  emptyMessage?: string;
}

const TVRow = ({ title, fetchShows, emptyMessage }: TVRowProps) => {
  const [shows, setShows] = useState<TVShow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await fetchShows();
        if (!cancelled) setShows(data.results);
      } catch (err) {
        console.error(`Failed to load TV row "${title}":`, err);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    };
    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -600 : 600,
      behavior: 'smooth',
    });
  };

  if (shows.length === 0) {
    if (!loaded || !emptyMessage) return null;
    return (
      <div className="mb-8 px-4 md:px-12">
        <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">{title}</h2>
        <p className="text-neutral-400 text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="mb-8 relative group">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-3 px-4 md:px-12">{title}</h2>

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
        {shows.map((show) => (
          <MovieCard key={show.id} movie={show} mediaType="tv" />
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

export default TVRow;
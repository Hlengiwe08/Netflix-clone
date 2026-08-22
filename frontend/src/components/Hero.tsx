import { useEffect, useState } from 'react';
import { Play, Info } from 'lucide-react';
import type { Movie } from '../types';
import * as moviesService from '../services/moviesService';
import TrailerModal from './TrailerModal';
import { useMovieModal } from '../context/MovieModalContext';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const Hero = ({ kidsMode = false }: { kidsMode?: boolean }) => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { openMovie } = useMovieModal();

  useEffect(() => {
    let cancelled = false;

    const loadHero = async () => {
      try {
        const data = await moviesService.getPopularMovies(1, kidsMode);
        const randomIndex = Math.floor(Math.random() * Math.min(5, data.results.length));
        const chosen = data.results[randomIndex];

        if (cancelled) return;
        setMovie(chosen);
        setTrailerKey(null);
        setShowTrailer(false);

        const videos = await moviesService.getMovieVideos(String(chosen.id));
        const trailer = videos.results.find(
          (v) => v.site === 'YouTube' && v.type === 'Trailer'
        );

        if (cancelled) return;

        if (trailer) {
          setTrailerKey(trailer.key);
          setTimeout(() => {
            if (!cancelled) setShowTrailer(true);
          }, 1500);
        }
      } catch (err) {
        console.error('Failed to load hero movie:', err);
      }
    };

    loadHero();

    return () => {
      cancelled = true;
    };
  }, [kidsMode]);

  if (!movie) {
    return <div className="h-[70vh] bg-neutral-900 animate-pulse" />;
  }

  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      {showTrailer && trailerKey ? (
        <iframe
          className="absolute top-1/2 left-1/2 w-[177.77vh] h-[100vh] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&modestbranding=1&showinfo=0&rel=0`}
          allow="autoplay; encrypted-media"
          title="Trailer preview"
        />
      ) : (
        <img
          src={`${IMAGE_BASE_URL}/original${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />

      <div className="absolute bottom-24 left-4 md:left-12 max-w-xl">
        <h1 className="text-white text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          {movie.title}
        </h1>
        <p className="text-white text-sm md:text-base mb-6 line-clamp-3 drop-shadow-lg">
          {movie.overview}
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => trailerKey && setShowModal(true)}
            disabled={!trailerKey}
            className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-semibold hover:bg-white/80 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play size={20} fill="black" />
            Play
          </button>
          <button
            onClick={() => openMovie(movie.id)}
            className="flex items-center gap-2 bg-white/20 text-white px-6 py-2 rounded font-semibold hover:bg-white/30 transition"
          >
            <Info size={20} />
            More Info
          </button>
        </div>
      </div>

      {showModal && trailerKey && (
        <TrailerModal trailerKey={trailerKey} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default Hero;
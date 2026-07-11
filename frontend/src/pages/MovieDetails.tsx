import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Check, ArrowLeft } from 'lucide-react';
import type { Movie } from '../types';
import * as moviesService from '../services/moviesService';
import * as watchlistService from '../services/watchlistService';
import { useProfile } from '../context/ProfileContext';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { activeProfile } = useProfile();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [watchlistLoading, setWatchlistLoading] = useState(false);

  useEffect(() => {
    if (!id || !activeProfile) return;

    const load = async () => {
      setLoading(true);
      try {
        const data = await moviesService.getMovieDetails(id);
        setMovie(data);

        const watchlist = await watchlistService.getWatchlist(activeProfile._id);
        setInWatchlist(watchlist.some((item) => item.tmdbId === data.id));
      } catch (err) {
        console.error('Failed to load movie details:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, activeProfile]);

  const handleWatchlistToggle = async () => {
    if (!movie || !activeProfile) return;
    setWatchlistLoading(true);

    try {
      if (inWatchlist) {
        await watchlistService.removeFromWatchlist(activeProfile._id, movie.id);
        setInWatchlist(false);
      } else {
        await watchlistService.addToWatchlist(
          activeProfile._id,
          movie.id,
          movie.title,
          movie.poster_path || '',
          'movie'
        );
        setInWatchlist(true);
      }
    } catch (err) {
      console.error('Failed to update watchlist:', err);
    } finally {
      setWatchlistLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-20 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition"
      >
        <ArrowLeft size={24} />
      </button>

      <div className="relative h-[60vh] w-full">
        {movie.backdrop_path && (
          <img
            src={`${IMAGE_BASE_URL}/original${movie.backdrop_path}`}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
      </div>

      <div className="relative -mt-32 z-10 px-4 md:px-12 pb-16 max-w-4xl">
        <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">{movie.title}</h1>

        <div className="flex items-center gap-4 text-neutral-300 text-sm mb-6">
          <span className="text-green-500 font-semibold">
            {Math.round(movie.vote_average * 10)}% Match
          </span>
          <span>{movie.release_date?.slice(0, 4)}</span>
        </div>

        <p className="text-white text-base md:text-lg mb-8 max-w-2xl">{movie.overview}</p>

        <button
          onClick={handleWatchlistToggle}
          disabled={watchlistLoading}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded font-semibold transition disabled:opacity-50"
        >
          {inWatchlist ? <Check size={20} /> : <Plus size={20} />}
          {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
        </button>
      </div>
    </div>
  );
};

export default MovieDetails;
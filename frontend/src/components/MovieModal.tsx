import { useEffect, useState } from 'react';
import { X, Play, Plus, Check, Volume2, VolumeX } from 'lucide-react';
import type { MovieFullDetails } from '../types';
import * as moviesService from '../services/moviesService';
import * as watchlistService from '../services/watchlistService';
import { useMovieModal } from '../context/MovieModalContext';
import { useProfile } from '../context/ProfileContext';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const MovieModal = () => {
  const { movieId, closeMovie } = useMovieModal();
  const { activeProfile } = useProfile();
  const [movie, setMovie] = useState<MovieFullDetails | null>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movieId) return;

    setLoading(true);
    setMovie(null);
    setTrailerKey(null);

    const load = async () => {
      try {
        const data = await moviesService.getMovieDetails(String(movieId));
        setMovie(data);

        const videos = await moviesService.getMovieVideos(String(movieId));
        const trailer = videos.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer');
        if (trailer) setTrailerKey(trailer.key);

        if (activeProfile) {
          const watchlist = await watchlistService.getWatchlist(activeProfile._id);
          setInWatchlist(watchlist.some((item) => item.tmdbId === movieId));
        }
      } catch (err) {
        console.error('Failed to load movie modal data:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [movieId, activeProfile]);

  const handleWatchlistToggle = async () => {
    if (!movie || !activeProfile) return;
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
    }
  };

  if (!movieId) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center overflow-y-auto py-8 px-4"
      onClick={closeMovie}
    >
      <div
        className="bg-neutral-900 rounded-md w-full max-w-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {loading || !movie ? (
          <div className="h-96 flex items-center justify-center">
            <p className="text-white">Loading...</p>
          </div>
        ) : (
          <>
            <div className="relative aspect-video bg-black">
              <button
                onClick={closeMovie}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black/90 text-white p-1.5 rounded-full transition"
              >
                <X size={22} />
              </button>

              {trailerKey ? (
                <>
                  <iframe
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=${
                      muted ? 1 : 0
                    }&controls=0&loop=1&playlist=${trailerKey}&modestbranding=1&showinfo=0&rel=0`}
                    allow="autoplay; encrypted-media"
                    title="Trailer"
                  />
                  <button
                    onClick={() => setMuted((prev) => !prev)}
                    className="absolute bottom-4 right-4 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full border border-white/40 transition"
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                </>
              ) : (
                movie.backdrop_path && (
                  <img
                    src={`${IMAGE_BASE_URL}/original${movie.backdrop_path}`}
                    alt={movie.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-white text-2xl md:text-3xl font-bold mb-3 drop-shadow-lg">
                  {movie.title}
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleWatchlistToggle}
                    className="flex items-center gap-2 bg-white hover:bg-white/80 text-black px-5 py-2 rounded font-semibold transition"
                  >
                    <Play size={18} fill="black" />
                    Play
                  </button>
                  <button
                    onClick={handleWatchlistToggle}
                    className="bg-neutral-700/80 hover:bg-neutral-600 text-white p-2.5 rounded-full border border-white/40 transition"
                    title={inWatchlist ? 'Remove from My List' : 'Add to My List'}
                  >
                    {inWatchlist ? <Check size={18} /> : <Plus size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 text-sm mb-4">
                  <span className="text-green-500 font-semibold">
                    {Math.round(movie.vote_average * 10)}% Match
                  </span>
                  <span className="text-neutral-300">{movie.release_date?.slice(0, 4)}</span>
                  {movie.certification && (
                    <span className="border border-neutral-500 text-neutral-300 text-xs px-1.5 py-0.5">
                      {movie.certification}
                    </span>
                  )}
                </div>
                <p className="text-white text-sm md:text-base">{movie.overview}</p>
              </div>

              <div className="text-sm text-neutral-400 space-y-3">
                {movie.credits?.cast && movie.credits.cast.length > 0 && (
                  <p>
                    <span className="text-neutral-500">Cast: </span>
                    <span className="text-neutral-200">
                      {movie.credits.cast
                        .slice(0, 3)
                        .map((c) => c.name)
                        .join(', ')}
                    </span>
                  </p>
                )}
                {movie.genres && movie.genres.length > 0 && (
                  <p>
                    <span className="text-neutral-500">Genres: </span>
                    <span className="text-neutral-200">
                      {movie.genres.map((g) => g.name).join(', ')}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
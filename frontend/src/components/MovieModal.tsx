import { useEffect, useState } from 'react';
import { X, Play, Plus, Check, Volume2, VolumeX } from 'lucide-react';
import type { Movie, MovieFullDetails, TVShowFullDetails } from '../types';
import * as moviesService from '../services/moviesService';
import * as tvService from '../services/tvService';
import * as watchlistService from '../services/watchlistService';
import { useMovieModal } from '../context/MovieModalContext';
import { useProfile } from '../context/ProfileContext';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

type Details = (MovieFullDetails | TVShowFullDetails) & { mediaType: 'movie' | 'tv' };

const MovieModal = () => {
  const { mediaId, mediaType, openMovie, closeMovie } = useMovieModal();
  const { activeProfile } = useProfile();
  const [item, setItem] = useState<Details | null>(null);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);
  const [similar, setSimilar] = useState<(Movie | any)[]>([]);

  useEffect(() => {
    if (!mediaId) return;

    let cancelled = false;
    setLoading(true);
    setItem(null);
    setTrailerKey(null);
    setSimilar([]);

    const load = async () => {
      try {
        const isTV = mediaType === 'tv';

        const data = isTV
          ? await tvService.getTVDetails(String(mediaId))
          : await moviesService.getMovieDetails(String(mediaId));

        if (cancelled) return;
        setItem({ ...data, mediaType } as Details);

        const videos = isTV
          ? await tvService.getTVVideos(String(mediaId))
          : await moviesService.getMovieVideos(String(mediaId));

        const trailer = videos.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer');
        if (!cancelled && trailer) setTrailerKey(trailer.key);

        if (activeProfile) {
          const watchlist = await watchlistService.getWatchlist(activeProfile._id);
          if (!cancelled) setInWatchlist(watchlist.some((w) => w.tmdbId === mediaId));
        }

        if (!cancelled && data.genres && data.genres.length > 0) {
          const genreId = data.genres[0].id;
          const similarData = isTV
            ? await tvService.getTVByGenre(genreId, 1)
            : await moviesService.getMoviesByGenre(genreId, 1);
          if (!cancelled) {
            setSimilar(
              similarData.results.filter((m: any) => m.id !== mediaId && m.poster_path).slice(0, 6)
            );
          }
        }
      } catch (err) {
        console.error('Failed to load modal data:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [mediaId, mediaType, activeProfile]);

  const handleWatchlistToggle = async () => {
    if (!item || !activeProfile) return;
    const title = 'title' in item ? item.title : item.name;
    try {
      if (inWatchlist) {
        await watchlistService.removeFromWatchlist(activeProfile._id, item.id);
        setInWatchlist(false);
      } else {
        await watchlistService.addToWatchlist(
          activeProfile._id,
          item.id,
          title,
          item.poster_path || '',
          item.mediaType
        );
        setInWatchlist(true);
      }
    } catch (err) {
      console.error('Failed to update watchlist:', err);
    }
  };

  const handleSimilarAdd = async (e: React.MouseEvent, m: any) => {
    e.stopPropagation();
    if (!activeProfile) return;
    const title = m.title || m.name;
    try {
      await watchlistService.addToWatchlist(
        activeProfile._id,
        m.id,
        title,
        m.poster_path || '',
        mediaType
      );
    } catch (err) {
      console.error('Failed to add similar item to watchlist:', err);
    }
  };

  if (!mediaId) return null;

  const title = item ? ('title' in item ? item.title : item.name) : '';
  const dateStr = item ? ('release_date' in item ? item.release_date : item.first_air_date) : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center overflow-y-auto py-8 px-4"
      onClick={closeMovie}
    >
      <div
        className="bg-neutral-900 rounded-md w-full max-w-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {loading || !item ? (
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
                item.backdrop_path && (
                  <img
                    src={`${IMAGE_BASE_URL}/original${item.backdrop_path}`}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-white text-2xl md:text-3xl font-bold mb-3 drop-shadow-lg">
                  {title}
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
                    {Math.round(item.vote_average * 10)}% Match
                  </span>
                  <span className="text-neutral-300">{dateStr?.slice(0, 4)}</span>
                  {item.certification && (
                    <span className="border border-neutral-500 text-neutral-300 text-xs px-1.5 py-0.5">
                      {item.certification}
                    </span>
                  )}
                  {item.mediaType === 'tv' && (
                    <span className="border border-neutral-500 text-neutral-300 text-xs px-1.5 py-0.5">
                      Series
                    </span>
                  )}
                </div>
                <p className="text-white text-sm md:text-base">{item.overview}</p>
              </div>

              <div className="text-sm text-neutral-400 space-y-3">
                {item.credits?.cast && item.credits.cast.length > 0 && (
                  <p>
                    <span className="text-neutral-500">Cast: </span>
                    <span className="text-neutral-200">
                      {item.credits.cast.slice(0, 3).map((c) => c.name).join(', ')}
                    </span>
                  </p>
                )}
                {item.genres && item.genres.length > 0 && (
                  <p>
                    <span className="text-neutral-500">Genres: </span>
                    <span className="text-neutral-200">
                      {item.genres.map((g) => g.name).join(', ')}
                    </span>
                  </p>
                )}
              </div>
            </div>

            {similar.length > 0 && (
              <div className="px-6 pb-6">
                <h3 className="text-white text-lg font-semibold mb-4">More Like This</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {similar.map((m) => (
                    <div
                      key={m.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => openMovie(m.id, mediaType)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') openMovie(m.id, mediaType);
                      }}
                      className="relative bg-neutral-800 rounded overflow-hidden text-left hover:ring-2 hover:ring-white transition group cursor-pointer"
                    >
                      {m.backdrop_path ? (
                        <img
                          src={`${IMAGE_BASE_URL}/w300${m.backdrop_path}`}
                          alt={m.title || m.name}
                          className="w-full aspect-video object-cover"
                        />
                      ) : (
                        <div className="w-full aspect-video bg-neutral-700" />
                      )}
                      <button
                        onClick={(e) => handleSimilarAdd(e, m)}
                        className="absolute top-2 right-2 bg-black/60 hover:bg-black/90 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition"
                        title="Add to My List"
                      >
                        <Plus size={16} />
                      </button>
                      <div className="p-2">
                        <p className="text-white text-xs font-medium mb-1">
                          {(m.release_date || m.first_air_date)?.slice(0, 4)}
                        </p>
                        <p className="text-neutral-300 text-xs line-clamp-2">{m.overview}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
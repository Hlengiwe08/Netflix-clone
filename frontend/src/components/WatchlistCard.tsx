import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { WatchlistItem } from '../types';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

interface WatchlistCardProps {
  item: WatchlistItem;
  onRemove: (tmdbId: number) => void;
}

const WatchlistCard = ({ item, onRemove }: WatchlistCardProps) => {
  return (
    <div className="relative group">
      <Link to={`/movie/${item.tmdbId}`}>
        <img
          src={`${IMAGE_BASE_URL}/w342${item.posterPath}`}
          alt={item.title}
          className="w-full h-auto rounded-md shadow-lg transition-transform duration-200 group-hover:scale-105"
        />
      </Link>
      <button
        onClick={() => onRemove(item.tmdbId)}
        className="absolute top-2 right-2 bg-black/70 hover:bg-red-600 text-white p-1.5 rounded-full transition opacity-0 group-hover:opacity-100"
        title="Remove from watchlist"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default WatchlistCard;
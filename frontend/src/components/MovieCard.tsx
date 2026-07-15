import type { Movie } from '../types';
import { useMovieModal } from '../context/MovieModalContext';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

interface MovieCardProps {
  movie: Movie;
  variant?: 'row' | 'grid';
}

const MovieCard = ({ movie, variant = 'row' }: MovieCardProps) => {
  const { openMovie } = useMovieModal();

  if (!movie.poster_path) return null;

  const widthClass = variant === 'row' ? 'flex-shrink-0 w-40 md:w-48' : 'w-full';

  return (
    <button
      onClick={() => openMovie(movie.id)}
      className={`${widthClass} text-left transition-transform duration-200 hover:scale-105`}
    >
      <img
        src={`${IMAGE_BASE_URL}/w342${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-auto rounded-md shadow-lg"
        loading="lazy"
      />
    </button>
  );
};

export default MovieCard;
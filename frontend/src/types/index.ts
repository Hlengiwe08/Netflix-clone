export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface WatchlistItem {
  _id: string;
  userId: string;
  tmdbId: number;
  title: string;
  posterPath: string;
  mediaType: 'movie' | 'tv';
  addedAt: string;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface VideosResponse {
  id: number;
  results: Video[];
}

export interface RecommendedMovie {
  id: number;
  title: string;
  overview: string | null;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
}

export interface RecommendationsResponse {
  message?: string;
  results: RecommendedMovie[];
}

export interface Profile {
  _id: string;
  userId: string;
  name: string;
  color: string;
  isKids: boolean;
  createdAt: string;
}

export interface CastMember {
  id: number;
  name: string;
}

export interface MovieFullDetails extends Movie {
  genres?: { id: number; name: string }[];
  credits?: { cast: CastMember[] };
  certification?: string;
}

export interface TVShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface TVShowFullDetails extends TVShow {
  genres?: { id: number; name: string }[];
  credits?: { cast: CastMember[] };
  certification?: string;
  number_of_seasons?: number;
}

export type MediaItem =
  | ({ mediaType: 'movie' } & Movie)
  | ({ mediaType: 'tv' } & TVShow);
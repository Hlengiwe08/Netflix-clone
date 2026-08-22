import api from './api';
import type { MoviesResponse, Genre, VideosResponse, MovieFullDetails } from '../types';

export const getPopularMovies = async (page: number = 1, kids: boolean = false): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>('/movies/popular', { params: { page, kids } });
  return response.data;
};

export const getMovieDetails = async (id: string): Promise<MovieFullDetails> => {
  const response = await api.get<MovieFullDetails>(`/movies/${id}`);
  return response.data;
};

export const getMoviesByGenre = async (
  genreId: number,
  page: number = 1,
  kids: boolean = false
): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>(`/movies/genre/${genreId}`, {
    params: { page, kids },
  });
  return response.data;
};

export const getGenres = async (): Promise<{ genres: Genre[] }> => {
  const response = await api.get<{ genres: Genre[] }>('/movies/genres');
  return response.data;
};

export const searchMovies = async (query: string, page: number = 1): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>('/movies/search', { params: { q: query, page } });
  return response.data;
};

export const getMovieVideos = async (id: string): Promise<VideosResponse> => {
  const response = await api.get<VideosResponse>(`/movies/${id}/videos`);
  return response.data;
};

export const getNowPlayingMovies = async (page: number = 1): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>('/movies/now-playing', { params: { page } });
  return response.data;
};

export const getUpcomingMovies = async (page: number = 1): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>('/movies/upcoming', { params: { page } });
  return response.data;
};
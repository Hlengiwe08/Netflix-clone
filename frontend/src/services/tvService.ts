import api from './api';
import type { TVShow, TVShowFullDetails, VideosResponse, Genre } from '../types';

interface TVResponse {
  page: number;
  results: TVShow[];
  total_pages: number;
  total_results: number;
}

export const getPopularTV = async (page: number = 1, kids: boolean = false): Promise<TVResponse> => {
  const response = await api.get<TVResponse>('/tv/popular', { params: { page, kids } });
  return response.data;
};

export const getTVDetails = async (id: string): Promise<TVShowFullDetails> => {
  const response = await api.get<TVShowFullDetails>(`/tv/${id}`);
  return response.data;
};

export const getTVVideos = async (id: string): Promise<VideosResponse> => {
  const response = await api.get<VideosResponse>(`/tv/${id}/videos`);
  return response.data;
};

export const getTVByGenre = async (
  genreId: number,
  page: number = 1,
  kids: boolean = false
): Promise<TVResponse> => {
  const response = await api.get<TVResponse>(`/tv/genre/${genreId}`, { params: { page, kids } });
  return response.data;
};

export const getTVGenres = async (): Promise<{ genres: Genre[] }> => {
  const response = await api.get<{ genres: Genre[] }>('/tv/genres');
  return response.data;
};

export const getOnTheAirTV = async (page: number = 1, kids: boolean = false): Promise<TVResponse> => {
  const response = await api.get<TVResponse>('/tv/on-the-air', { params: { page, kids } });
  return response.data;
};

export const searchTV = async (query: string, page: number = 1): Promise<TVResponse> => {
  const response = await api.get<TVResponse>('/tv/search', { params: { q: query, page } });
  return response.data;
};
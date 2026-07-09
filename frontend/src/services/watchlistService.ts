import api from './api';
import type { WatchlistItem } from '../types';

export const getWatchlist = async (): Promise<WatchlistItem[]> => {
  const response = await api.get<WatchlistItem[]>('/watchlist');
  return response.data;
};

export const addToWatchlist = async (
  tmdbId: number,
  title: string,
  posterPath: string,
  mediaType: 'movie' | 'tv' = 'movie'
): Promise<WatchlistItem> => {
  const response = await api.post<WatchlistItem>('/watchlist', { tmdbId, title, posterPath, mediaType });
  return response.data;
};

export const removeFromWatchlist = async (tmdbId: number): Promise<void> => {
  await api.delete(`/watchlist/${tmdbId}`);
};
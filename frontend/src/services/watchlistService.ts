import api from './api';
import type { WatchlistItem } from '../types';

export const getWatchlist = async (profileId: string): Promise<WatchlistItem[]> => {
  const response = await api.get<WatchlistItem[]>('/watchlist', { params: { profileId } });
  return response.data;
};

export const addToWatchlist = async (
  profileId: string,
  tmdbId: number,
  title: string,
  posterPath: string,
  mediaType: 'movie' | 'tv' = 'movie'
): Promise<WatchlistItem> => {
  const response = await api.post<WatchlistItem>('/watchlist', {
    profileId,
    tmdbId,
    title,
    posterPath,
    mediaType,
  });
  return response.data;
};

export const removeFromWatchlist = async (profileId: string, tmdbId: number): Promise<void> => {
  await api.delete(`/watchlist/${tmdbId}`, { params: { profileId } });
};
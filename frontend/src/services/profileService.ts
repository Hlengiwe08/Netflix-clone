import api from './api';
import type { Profile } from '../types';

export const getProfiles = async (): Promise<Profile[]> => {
  const response = await api.get<Profile[]>('/profiles');
  return response.data;
};

export const createProfile = async (name: string, color: string): Promise<Profile> => {
  const response = await api.post<Profile>('/profiles', { name, color });
  return response.data;
};

export const deleteProfile = async (id: string): Promise<void> => {
  await api.delete(`/profiles/${id}`);
};
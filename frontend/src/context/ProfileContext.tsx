import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Profile } from '../types';
import { useAuth } from './AuthContext';
import * as profileService from '../services/profileService';

interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile | null;
  loading: boolean;
  selectProfile: (profile: Profile) => void;
  addProfile: (name: string, color: string) => Promise<void>;
  removeProfile: (profileId: string) => Promise<void>;
  clearActiveProfile: () => void;
  refreshProfiles: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const AVATAR_COLORS = ['#e50914', '#0071eb', '#00a86b', '#f5a623', '#9013fe', '#ff6b9d'];

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfiles = async () => {
    if (!user) {
      setProfiles([]);
      setActiveProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      let fetched = await profileService.getProfiles();

      const hasNonKidsProfile = fetched.some((p) => !p.isKids);
      if (!hasNonKidsProfile) {
        const created = await profileService.createProfile(user.name, AVATAR_COLORS[0]);
        fetched = [...fetched, created];
      }

      setProfiles(fetched);

      const activeId = localStorage.getItem(`activeProfileId_${user.id}`);
      const active = fetched.find((p) => p._id === activeId) || null;
      setActiveProfile(active);
    } catch (err) {
      console.error('Failed to load profiles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfiles();
  }, [user]);

  const selectProfile = (profile: Profile) => {
    if (!user) return;
    localStorage.setItem(`activeProfileId_${user.id}`, profile._id);
    setActiveProfile(profile);
  };

  const addProfile = async (name: string, color: string) => {
    if (!user || profiles.length >= 5) return;
    const created = await profileService.createProfile(name, color);
    setProfiles((prev) => [...prev, created]);
  };

  const removeProfile = async (profileId: string) => {
    if (!user || profiles.length <= 1) return;
    await profileService.deleteProfile(profileId);
    setProfiles((prev) => prev.filter((p) => p._id !== profileId));
    if (activeProfile?._id === profileId) {
      setActiveProfile(null);
      localStorage.removeItem(`activeProfileId_${user.id}`);
    }
  };

  const clearActiveProfile = () => {
    if (!user) return;
    localStorage.removeItem(`activeProfileId_${user.id}`);
    setActiveProfile(null);
  };

  return (
    <ProfileContext.Provider
      value={{
        profiles,
        activeProfile,
        loading,
        selectProfile,
        addProfile,
        removeProfile,
        clearActiveProfile,
        refreshProfiles: loadProfiles,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
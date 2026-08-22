import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type MediaType = 'movie' | 'tv';

interface MovieModalContextType {
  mediaId: number | null;
  mediaType: MediaType;
  openMovie: (id: number, type?: MediaType) => void;
  closeMovie: () => void;
}

const MovieModalContext = createContext<MovieModalContextType | undefined>(undefined);

export const MovieModalProvider = ({ children }: { children: ReactNode }) => {
  const [mediaId, setMediaId] = useState<number | null>(null);
  const [mediaType, setMediaType] = useState<MediaType>('movie');

  return (
    <MovieModalContext.Provider
      value={{
        mediaId,
        mediaType,
        openMovie: (id, type = 'movie') => {
          setMediaId(id);
          setMediaType(type);
        },
        closeMovie: () => setMediaId(null),
      }}
    >
      {children}
    </MovieModalContext.Provider>
  );
};

export const useMovieModal = () => {
  const context = useContext(MovieModalContext);
  if (context === undefined) {
    throw new Error('useMovieModal must be used within a MovieModalProvider');
  }
  return context;
};
import { createContext, useContext, useState, ReactNode } from 'react';

interface MovieModalContextType {
  movieId: number | null;
  openMovie: (id: number) => void;
  closeMovie: () => void;
}

const MovieModalContext = createContext<MovieModalContextType | undefined>(undefined);

export const MovieModalProvider = ({ children }: { children: ReactNode }) => {
  const [movieId, setMovieId] = useState<number | null>(null);

  return (
    <MovieModalContext.Provider
      value={{ movieId, openMovie: (id) => setMovieId(id), closeMovie: () => setMovieId(null) }}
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
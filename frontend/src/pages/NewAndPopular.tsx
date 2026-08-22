import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MovieRow from '../components/MovieRow';
import TVRow from '../components/TVRow';
import * as moviesService from '../services/moviesService';
import * as tvService from '../services/tvService';
import { useProfile } from '../context/ProfileContext';

const NewAndPopular = () => {
  const { activeProfile } = useProfile();
  const isKids = activeProfile?.isKids || false;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 pb-16">
        <h1 className="text-white text-2xl md:text-3xl font-bold mb-6 px-4 md:px-12">
          New &amp; Popular
        </h1>

        {isKids ? (
          <>
            <MovieRow title="New for Kids" fetchMovies={() => moviesService.getPopularMovies(1, true)} />
            <TVRow title="Kids Shows" fetchShows={() => tvService.getOnTheAirTV(1, true)} />
            <TVRow title="Family Favorites" fetchShows={() => tvService.getPopularTV(1, true)} />
          </>
        ) : (
          <>
            <MovieRow title="Now Playing in Cinemas" fetchMovies={() => moviesService.getNowPlayingMovies(1)} />
            <MovieRow title="Coming Soon" fetchMovies={() => moviesService.getUpcomingMovies(1)} />
            <TVRow title="Currently Airing" fetchShows={() => tvService.getOnTheAirTV(1)} />
            <MovieRow title="Popular on Netflix" fetchMovies={() => moviesService.getPopularMovies(1)} />
            <TVRow title="Popular TV Shows" fetchShows={() => tvService.getPopularTV(1)} />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default NewAndPopular;
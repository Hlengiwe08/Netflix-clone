import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TVRow from '../components/TVRow';
import * as tvService from '../services/tvService';
import { useProfile } from '../context/ProfileContext';

const TVShows = () => {
  const { activeProfile } = useProfile();
  const isKids = activeProfile?.isKids || false;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 pb-16">
        <h1 className="text-white text-2xl md:text-3xl font-bold mb-6 px-4 md:px-12">TV Shows</h1>

        {isKids ? (
          <>
            <TVRow title="Popular for Kids" fetchShows={() => tvService.getPopularTV(1, true)} />
            <TVRow title="Animation" fetchShows={() => tvService.getTVByGenre(16, 1, true)} />
            <TVRow title="Kids" fetchShows={() => tvService.getTVByGenre(10762, 1, true)} />
          </>
        ) : (
          <>
            <TVRow title="Popular TV Shows" fetchShows={() => tvService.getPopularTV(1)} />
            <TVRow title="Drama" fetchShows={() => tvService.getTVByGenre(18, 1)} />
            <TVRow title="Comedy Series" fetchShows={() => tvService.getTVByGenre(35, 1)} />
            <TVRow title="Crime" fetchShows={() => tvService.getTVByGenre(80, 1)} />
            <TVRow title="Sci-Fi & Fantasy" fetchShows={() => tvService.getTVByGenre(10765, 1)} />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default TVShows;
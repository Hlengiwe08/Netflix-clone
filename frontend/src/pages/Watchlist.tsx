import { useEffect, useState } from 'react';
import type { WatchlistItem } from '../types';
import * as watchlistService from '../services/watchlistService';
import WatchlistCard from '../components/WatchlistCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Watchlist = () => {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await watchlistService.getWatchlist();
        setItems(data);
      } catch (err) {
        console.error('Failed to load watchlist:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleRemove = async (tmdbId: number) => {
    try {
      await watchlistService.removeFromWatchlist(tmdbId);
      setItems((prev) => prev.filter((item) => item.tmdbId !== tmdbId));
    } catch (err) {
      console.error('Failed to remove from watchlist:', err);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24 px-4 md:px-12">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">My List</h2>

        {loading && <p className="text-neutral-400">Loading...</p>}

        {!loading && items.length === 0 && (
          <p className="text-neutral-400">
            Your watchlist is empty. Add movies from their details page.
          </p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <WatchlistCard key={item._id} item={item} onRemove={handleRemove} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Watchlist;
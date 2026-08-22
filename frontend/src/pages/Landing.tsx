import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { Movie } from '../types';
import * as moviesService from '../services/moviesService';
import TrendingRow from '../components/TrendingRow';
import ReasonsToJoin from '../components/ReasonsToJoin';
import FaqAccordion from '../components/FaqAccordion';
import Footer from '../components/Footer';

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posters, setPosters] = useState<Movie[]>([]);
  const [email, setEmail] = useState('');
  const [emailBottom, setEmailBottom] = useState('');

  useEffect(() => {
    const loadPosters = async () => {
      try {
        const [page1, page2] = await Promise.all([
          moviesService.getPopularMovies(1),
          moviesService.getPopularMovies(2),
        ]);
        setPosters([...page1.results, ...page2.results].filter((m) => m.poster_path));
      } catch (err) {
        console.error('Failed to load landing posters:', err);
      }
    };
    loadPosters();
  }, []);

  if (user) {
    return <Navigate to="/browse" replace />;
  }

  const handleGetStarted = (e: FormEvent, value: string) => {
    e.preventDefault();
    navigate(`/register${value ? `?email=${encodeURIComponent(value)}` : ''}`);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <div className="grid grid-cols-6 md:grid-cols-8 gap-1 -rotate-6 scale-125 origin-center">
            {posters.slice(0, 48).map((movie, i) => (
              <img
                key={`${movie.id}-${i}`}
                src={`${IMAGE_BASE_URL}/w342${movie.poster_path}`}
                alt=""
                className="w-full h-auto"
              />
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black" />

        <div className="relative z-10 flex items-center justify-between px-4 md:px-12 py-6">
          <h1 className="text-red-600 text-2xl md:text-4xl font-extrabold tracking-tight">
            NETFLIX
          </h1>
          <button
            onClick={() => navigate('/login')}
            className="bg-red-600 hover:bg-red-700 text-white text-sm md:text-base font-semibold px-4 md:px-5 py-1.5 rounded transition"
          >
            Sign In
          </button>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-16 md:pt-32 pb-24">
          <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold max-w-3xl leading-tight mb-4">
            Unlimited movies, TV shows, and more.
          </h2>
          <p className="text-white text-lg md:text-2xl mb-4">Watch anywhere. Cancel anytime.</p>
          <p className="text-neutral-300 text-sm md:text-lg mb-6 max-w-xl">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <form
            onSubmit={(e) => handleGetStarted(e, email)}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-xl px-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 bg-black/60 border border-neutral-500 text-white placeholder-neutral-400 rounded px-4 py-3 outline-none focus:border-white text-base"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded text-lg transition whitespace-nowrap"
            >
              Get Started
              <ChevronRight size={22} />
            </button>
          </form>
        </div>
      </div>

      {/* Trending Now */}
      <TrendingRow />

      {/* More Reasons to Join */}
      <ReasonsToJoin />

      {/* FAQ */}
      <FaqAccordion />

      {/* Second email capture, just above the footer, like real Netflix */}
      <section className="px-4 md:px-12 py-16 bg-black flex flex-col items-center">
        <p className="text-white text-lg md:text-2xl mb-6 max-w-xl">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <form
          onSubmit={(e) => handleGetStarted(e, emailBottom)}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-xl"
        >
          <input
            type="email"
            value={emailBottom}
            onChange={(e) => setEmailBottom(e.target.value)}
            placeholder="Email address"
            className="flex-1 bg-black border border-neutral-500 text-white placeholder-neutral-400 rounded px-4 py-3 outline-none focus:border-white text-base"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded text-lg transition whitespace-nowrap"
          >
            Get Started
            <ChevronRight size={22} />
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';

const Navbar = () => {
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { user, logout } = useAuth();
  const { activeProfile, clearActiveProfile } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const navLinks = [
    { label: 'Home', path: '/browse' },
    { label: 'TV Shows', path: '#' },
    { label: 'Movies', path: '#' },
    { label: 'New & Popular', path: '#' },
    { label: 'My List', path: '/watchlist' },
    { label: 'Browse by Languages', path: '#' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 md:px-12 py-4 transition-colors duration-300 ${
        scrolled ? 'bg-black' : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
      }`}
    >
      <div className="flex items-center gap-6 md:gap-8">
        <h1
          onClick={() => navigate('/browse')}
          className="text-red-600 text-2xl md:text-3xl font-extrabold cursor-pointer tracking-tight"
        >
          NETFLIX
        </h1>

        <div className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => link.path !== '#' && navigate(link.path)}
              className={`text-sm transition ${
                location.pathname === link.path
                  ? 'text-white font-semibold'
                  : 'text-neutral-300 font-normal hover:text-neutral-100'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-5">
        <form onSubmit={handleSearch} className="flex items-center">
          {showSearch && (
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Titles, people, genres"
              autoFocus
              onBlur={() => !query && setShowSearch(false)}
              className="bg-black/80 border border-white/40 text-white text-sm px-3 py-2 rounded mr-1 outline-none w-40 md:w-64"
            />
          )}
          <button
            type="button"
            onClick={() => setShowSearch((prev) => !prev)}
            className="text-white p-1"
          >
            {showSearch ? <X size={20} /> : <Search size={20} />}
          </button>
        </form>

        <button className="text-white p-1 hidden sm:block">
          <Bell size={20} />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowProfileMenu((prev) => !prev)}
            className="flex items-center gap-1"
          >
            <div
              className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-semibold"
              style={{ backgroundColor: activeProfile?.color || '#e50914' }}
            >
              {activeProfile?.name?.charAt(0).toUpperCase() || user?.name?.charAt(0).toUpperCase()}
            </div>
            <ChevronDown
              size={16}
              className={`text-white transition-transform ${showProfileMenu ? 'rotate-180' : ''}`}
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-black/95 border border-white/10 rounded shadow-lg py-2">
              <div className="px-4 py-2 text-neutral-300 text-sm border-b border-white/10">
                {activeProfile?.name}
              </div>
              <button
                onClick={() => {
                  clearActiveProfile();
                  navigate('/profiles');
                }}
                className="w-full text-left px-4 py-2 text-white text-sm hover:bg-white/10 transition"
              >
                Switch Profiles
              </button>
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-white text-sm hover:bg-white/10 transition"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
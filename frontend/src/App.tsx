import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import SearchResults from './pages/SearchResults';
import Watchlist from './pages/Watchlist';
import ProfileSelect from './pages/ProfileSelect';
import ProtectedRoute from './components/ProtectedRoute';
import ProfileProtectedRoute from './components/ProfileProtectedRoute';
import MovieModal from './components/MovieModal';
import TVShows from './pages/TVShows';
import Movies from './pages/Movies';
import NewAndPopular from './pages/NewAndPopular';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profiles"
          element={
            <ProtectedRoute>
              <ProfileSelect />
            </ProtectedRoute>
          }
        />
        <Route
          path="/browse"
          element={
            <ProfileProtectedRoute>
              <Home />
            </ProfileProtectedRoute>
          }
        />
        <Route
          path="/movie/:id"
          element={
            <ProfileProtectedRoute>
              <MovieDetails />
            </ProfileProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProfileProtectedRoute>
              <SearchResults />
            </ProfileProtectedRoute>
          }
        />
        <Route
          path="/watchlist"
          element={
            <ProfileProtectedRoute>
              <Watchlist />
            </ProfileProtectedRoute>
          }
        />
        <Route
          path="/tv-shows"
          element={
            <ProfileProtectedRoute>
              <TVShows />
            </ProfileProtectedRoute>
          }
        />
        <Route
  path="/movies"
  element={
    <ProfileProtectedRoute>
      <Movies />
    </ProfileProtectedRoute>
  }
/>
<Route
  path="/new-and-popular"
  element={
    <ProfileProtectedRoute>
      <NewAndPopular />
    </ProfileProtectedRoute>
  }
/>
      </Routes>
      <MovieModal />
    </>
  );
}

export default App;
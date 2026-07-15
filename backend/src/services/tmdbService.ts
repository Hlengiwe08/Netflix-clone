import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
});

const getApiKey = () => process.env.TMDB_API_KEY;

export const getPopularMovies = async (page: number = 1) => {
  const response = await tmdbClient.get('/movie/popular', {
    params: { api_key: getApiKey(), page },
  });
  return response.data;
};

export const getMovieDetails = async (movieId: string) => {
  const response = await tmdbClient.get(`/movie/${movieId}`, {
    params: { api_key: getApiKey(), append_to_response: 'credits, release_dates'},
  });
  return response.data;
};

export const getMoviesByGenre = async (genreId: number, page: number = 1) => {
  const response = await tmdbClient.get('/discover/movie', {
    params: { api_key: getApiKey(), with_genres: genreId, page },
  });
  return response.data;
};

export const getGenres = async () => {
  const response = await tmdbClient.get('/genre/movie/list', {
    params: { api_key: getApiKey() },
  });
  return response.data;
};

export const searchMovies = async (query: string, page: number = 1) => {
  const response = await tmdbClient.get('/search/movie', {
    params: { api_key: getApiKey(), query, page },
  });
  return response.data;
};

export const getMovieVideos = async (movieId: string) => {
  const response = await tmdbClient.get(`/movie/${movieId}/videos`, {
    params: { api_key: getApiKey() },
  });
  return response.data;
};
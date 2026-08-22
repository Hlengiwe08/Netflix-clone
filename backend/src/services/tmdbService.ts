import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
});

const getApiKey = () => process.env.TMDB_API_KEY;

const KIDS_GENRES = '16,10751'; // Animation, Family
const KIDS_GENRES_TV = '16,10762,10751'; // Animation, Kids, Family

// ---------- MOVIES ----------

export const getPopularMovies = async (page: number = 1, kids: boolean = false) => {
  if (kids) {
    const response = await tmdbClient.get('/discover/movie', {
      params: {
        api_key: getApiKey(),
        page,
        sort_by: 'popularity.desc',
        with_genres: KIDS_GENRES,
        certification_country: 'US',
        'certification.lte': 'PG',
        include_adult: false,
      },
    });
    return response.data;
  }

  const response = await tmdbClient.get('/movie/popular', { params: { api_key: getApiKey(), page } });
  return response.data;
};

export const getNowPlayingMovies = async (page: number = 1) => {
  const response = await tmdbClient.get('/movie/now_playing', { params: { api_key: getApiKey(), page } });
  return response.data;
};

export const getUpcomingMovies = async (page: number = 1) => {
  const response = await tmdbClient.get('/movie/upcoming', { params: { api_key: getApiKey(), page } });
  return response.data;
};

export const getMovieDetails = async (movieId: string) => {
  const response = await tmdbClient.get(`/movie/${movieId}`, {
    params: { api_key: getApiKey(), append_to_response: 'credits,release_dates' },
  });
  return response.data;
};

export const getMovieVideos = async (movieId: string) => {
  const response = await tmdbClient.get(`/movie/${movieId}/videos`, {
    params: { api_key: getApiKey() },
  });
  return response.data;
};

export const getMoviesByGenre = async (genreId: number, page: number = 1, kids: boolean = false) => {
  const params: Record<string, any> = {
    api_key: getApiKey(),
    with_genres: genreId,
    page,
  };

  if (kids) {
    params.certification_country = 'US';
    params['certification.lte'] = 'PG';
    params.include_adult = false;
  }

  const response = await tmdbClient.get('/discover/movie', { params });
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

// ---------- TV ----------

export const getPopularTV = async (page: number = 1, kids: boolean = false) => {
  if (kids) {
    const response = await tmdbClient.get('/discover/tv', {
      params: {
        api_key: getApiKey(),
        page,
        sort_by: 'popularity.desc',
        with_genres: KIDS_GENRES_TV,
        include_adult: false,
      },
    });
    return response.data;
  }

  const response = await tmdbClient.get('/tv/popular', { params: { api_key: getApiKey(), page } });
  return response.data;
};

export const getTVDetails = async (tvId: string) => {
  const response = await tmdbClient.get(`/tv/${tvId}`, {
    params: { api_key: getApiKey(), append_to_response: 'credits,content_ratings' },
  });
  return response.data;
};

export const getTVVideos = async (tvId: string) => {
  const response = await tmdbClient.get(`/tv/${tvId}/videos`, { params: { api_key: getApiKey() } });
  return response.data;
};

export const getTVByGenre = async (genreId: number, page: number = 1, kids: boolean = false) => {
  const params: Record<string, any> = {
    api_key: getApiKey(),
    with_genres: genreId,
    page,
  };

  if (kids) {
    params.include_adult = false;
  }

  const response = await tmdbClient.get('/discover/tv', { params });
  return response.data;
};

export const getTVGenres = async () => {
  const response = await tmdbClient.get('/genre/tv/list', { params: { api_key: getApiKey() } });
  return response.data;
};

export const getOnTheAirTV = async (page: number = 1, kids: boolean = false) => {
  if (kids) {
    const response = await tmdbClient.get('/discover/tv', {
      params: {
        api_key: getApiKey(),
        page,
        with_genres: KIDS_GENRES_TV,
        include_adult: false,
        'air_date.gte': new Date().toISOString().slice(0, 10),
      },
    });
    return response.data;
  }

  const response = await tmdbClient.get('/tv/on_the_air', { params: { api_key: getApiKey(), page } });
  return response.data;
};

export const searchTV = async (query: string, page: number = 1) => {
  const response = await tmdbClient.get('/search/tv', {
    params: { api_key: getApiKey(), query, page },
  });
  return response.data;
};
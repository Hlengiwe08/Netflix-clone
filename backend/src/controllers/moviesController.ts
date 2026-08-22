import { Request, Response } from 'express';
import * as tmdbService from '../services/tmdbService';

export const getPopular = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const kids = req.query.kids === 'true';
    const data = await tmdbService.getPopularMovies(page, kids);
    res.json(data);
  } catch (error) {
    console.error('Get popular movies error:', error);
    res.status(500).json({ message: 'Failed to fetch popular movies' });
  }
};

export const getDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: any = await tmdbService.getMovieDetails(id);

    let certification = '';
    const releaseDates = data.release_dates?.results || [];
    const zaRelease = releaseDates.find((r: any) => r.iso_3166_1 === 'ZA');
    const usRelease = releaseDates.find((r: any) => r.iso_3166_1 === 'US');
    const match = zaRelease || usRelease;
    if (match && match.release_dates.length > 0) {
      certification = match.release_dates[0].certification;
    }

    res.json({ ...data, certification });
  } catch (error) {
    console.error('Get movie details error:', error);
    res.status(500).json({ message: 'Failed to fetch movie details' });
  }
};

export const getByGenre = async (req: Request, res: Response) => {
  try {
    const { genreId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const kids = req.query.kids === 'true';
    const data = await tmdbService.getMoviesByGenre(parseInt(genreId), page, kids);
    res.json(data);
  } catch (error) {
    console.error('Get movies by genre error:', error);
    res.status(500).json({ message: 'Failed to fetch movies by genre' });
  }
};

export const getAllGenres = async (req: Request, res: Response) => {
  try {
    const data = await tmdbService.getGenres();
    res.json(data);
  } catch (error) {
    console.error('Get genres error:', error);
    res.status(500).json({ message: 'Failed to fetch genres' });
  }
};

export const search = async (req: Request, res: Response) => {
  try {
    const query = typeof req.query.q === 'string' ? req.query.q : '';
    const page = parseInt(req.query.page as string) || 1;
    if (!query) {
      return res.status(400).json({ message: 'Query parameter "q" is required' });
    }
    const data = await tmdbService.searchMovies(query, page);
    res.json(data);
  } catch (error) {
    console.error('Search movies error:', error);
    res.status(500).json({ message: 'Failed to search movies' });
  }
};

export const getVideos = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getMovieVideos(id);
    res.json(data);
  } catch (error) {
    console.error('Get movie videos error:', error);
    res.status(500).json({ message: 'Failed to fetch movie videos' });
  }
};

export const getNowPlaying = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const data = await tmdbService.getNowPlayingMovies(page);
    res.json(data);
  } catch (error) {
    console.error('Get now playing error:', error);
    res.status(500).json({ message: 'Failed to fetch now playing movies' });
  }
};

export const getUpcoming = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const data = await tmdbService.getUpcomingMovies(page);
    res.json(data);
  } catch (error) {
    console.error('Get upcoming error:', error);
    res.status(500).json({ message: 'Failed to fetch upcoming movies' });
  }
};
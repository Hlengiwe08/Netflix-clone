import { Request, Response } from 'express';
import * as tmdbService from '../services/tmdbService';

export const getPopular = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const kids = req.query.kids === 'true';
    const data = await tmdbService.getPopularTV(page, kids);
    res.json(data);
  } catch (error) {
    console.error('Get popular TV error:', error);
    res.status(500).json({ message: 'Failed to fetch popular TV shows' });
  }
};

export const getDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: any = await tmdbService.getTVDetails(id);

    let certification = '';
    const ratings = data.content_ratings?.results || [];
    const zaRating = ratings.find((r: any) => r.iso_3166_1 === 'ZA');
    const usRating = ratings.find((r: any) => r.iso_3166_1 === 'US');
    const match = zaRating || usRating;
    if (match) {
      certification = Array.isArray(match.rating) ? match.rating[0] : match.rating;
    }

    res.json({ ...data, certification });
  } catch (error) {
    console.error('Get TV details error:', error);
    res.status(500).json({ message: 'Failed to fetch TV details' });
  }
};

export const getByGenre = async (req: Request, res: Response) => {
  try {
    const { genreId } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const kids = req.query.kids === 'true';
    const data = await tmdbService.getTVByGenre(parseInt(genreId), page, kids);
    res.json(data);
  } catch (error) {
    console.error('Get TV by genre error:', error);
    res.status(500).json({ message: 'Failed to fetch TV shows by genre' });
  }
};

export const getAllGenres = async (req: Request, res: Response) => {
  try {
    const data = await tmdbService.getTVGenres();
    res.json(data);
  } catch (error) {
    console.error('Get TV genres error:', error);
    res.status(500).json({ message: 'Failed to fetch TV genres' });
  }
};

export const getVideos = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await tmdbService.getTVVideos(id);
    res.json(data);
  } catch (error) {
    console.error('Get TV videos error:', error);
    res.status(500).json({ message: 'Failed to fetch TV videos' });
  }
};

export const getOnTheAir = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const kids = req.query.kids === 'true';
    const data = await tmdbService.getOnTheAirTV(page, kids);
    res.json(data);
  } catch (error) {
    console.error('Get on the air TV error:', error);
    res.status(500).json({ message: 'Failed to fetch on-the-air TV shows' });
  }
};

export const search = async (req: Request, res: Response) => {
  try {
    const query = typeof req.query.q === 'string' ? req.query.q : '';
    const page = parseInt(req.query.page as string) || 1;
    if (!query) return res.status(400).json({ message: 'Query parameter "q" is required' });
    const data = await tmdbService.searchTV(query, page);
    res.json(data);
  } catch (error) {
    console.error('Search TV error:', error);
    res.status(500).json({ message: 'Failed to search TV shows' });
  }
};
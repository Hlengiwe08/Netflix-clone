import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import Watchlist from '../models/Watchlist';

export const getWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const items = await Watchlist.find({ userId: req.userId }).sort({ addedAt: -1 });
    res.json(items);
  } catch (error) {
    console.error('Get watchlist error:', error);
    res.status(500).json({ message: 'Failed to fetch watchlist' });
  }
};

export const addToWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const { tmdbId, title, posterPath, mediaType } = req.body;

    if (!tmdbId || !title) {
      return res.status(400).json({ message: 'tmdbId and title are required' });
    }

    const existing = await Watchlist.findOne({ userId: req.userId, tmdbId });
    if (existing) {
      return res.status(400).json({ message: 'Movie already in watchlist' });
    }

    const item = await Watchlist.create({
      userId: req.userId,
      tmdbId,
      title,
      posterPath,
      mediaType: mediaType || 'movie',
    });

    res.status(201).json(item);
  } catch (error) {
    console.error('Add to watchlist error:', error);
    res.status(500).json({ message: 'Failed to add to watchlist' });
  }
};

export const removeFromWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const { tmdbId } = req.params;

    const result = await Watchlist.findOneAndDelete({
      userId: req.userId,
      tmdbId: parseInt(tmdbId),
    });

    if (!result) {
      return res.status(404).json({ message: 'Item not found in watchlist' });
    }

    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    console.error('Remove from watchlist error:', error);
    res.status(500).json({ message: 'Failed to remove from watchlist' });
  }
};
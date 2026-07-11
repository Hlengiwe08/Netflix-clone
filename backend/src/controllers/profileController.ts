import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import Profile from '../models/Profile';

export const getProfiles = async (req: AuthRequest, res: Response) => {
  try {
    const profiles = await Profile.find({ userId: req.userId }).sort({ createdAt: 1 });
    res.json(profiles);
  } catch (error) {
    console.error('Get profiles error:', error);
    res.status(500).json({ message: 'Failed to fetch profiles' });
  }
};

export const createProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { name, color } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Profile name is required' });
    }

    const existingCount = await Profile.countDocuments({ userId: req.userId });
    if (existingCount >= 5) {
      return res.status(400).json({ message: 'Maximum of 5 profiles reached' });
    }

    const profile = await Profile.create({
      userId: req.userId,
      name,
      color: color || '#e50914',
    });

    res.status(201).json(profile);
  } catch (error) {
    console.error('Create profile error:', error);
    res.status(500).json({ message: 'Failed to create profile' });
  }
};

export const deleteProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existingCount = await Profile.countDocuments({ userId: req.userId });
    if (existingCount <= 1) {
      return res.status(400).json({ message: 'Cannot delete the last profile' });
    }

    const profile = await Profile.findOneAndDelete({ _id: id, userId: req.userId });

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json({ message: 'Profile deleted' });
  } catch (error) {
    console.error('Delete profile error:', error);
    res.status(500).json({ message: 'Failed to delete profile' });
  }
};
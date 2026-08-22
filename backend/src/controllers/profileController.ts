import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import Profile from '../models/Profile';

export const getProfiles = async (req: AuthRequest, res: Response) => {
  try {
    let profiles = await Profile.find({ userId: req.userId }).sort({ createdAt: 1 });

    const hasKidsProfile = profiles.some((p) => p.isKids);
    if (!hasKidsProfile) {
      const kidsProfile = await Profile.create({
        userId: req.userId,
        name: 'Kids',
        color: '#f5a623',
        isKids: true,
      });
      profiles = [...profiles, kidsProfile];
    }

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
      isKids: false,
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

    const target = await Profile.findOne({ _id: id, userId: req.userId });
    if (!target) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    if (target.isKids) {
      return res.status(400).json({ message: 'The Kids profile cannot be deleted' });
    }

    const existingCount = await Profile.countDocuments({ userId: req.userId });
    if (existingCount <= 1) {
      return res.status(400).json({ message: 'Cannot delete the last profile' });
    }

    await Profile.findOneAndDelete({ _id: id, userId: req.userId });

    res.json({ message: 'Profile deleted' });
  } catch (error) {
    console.error('Delete profile error:', error);
    res.status(500).json({ message: 'Failed to delete profile' });
  }
};
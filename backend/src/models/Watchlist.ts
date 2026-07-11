import mongoose, { Schema, Document } from 'mongoose';

export interface IWatchlistItem extends Document {
  userId: mongoose.Types.ObjectId;
  profileId: mongoose.Types.ObjectId;
  tmdbId: number;
  title: string;
  posterPath: string;
  mediaType: 'movie' | 'tv';
  addedAt: Date;
}

const WatchlistSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  profileId: {
    type: Schema.Types.ObjectId,
    ref: 'Profile',
    required: true,
  },
  tmdbId: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  posterPath: {
    type: String,
  },
  mediaType: {
    type: String,
    enum: ['movie', 'tv'],
    default: 'movie',
  },
  addedAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent the same profile from adding the same movie twice
WatchlistSchema.index({ profileId: 1, tmdbId: 1 }, { unique: true });

export default mongoose.model<IWatchlistItem>('Watchlist', WatchlistSchema);
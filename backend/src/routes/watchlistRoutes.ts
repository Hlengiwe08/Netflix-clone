import { Router } from 'express';
import { authenticate } from '../middleware/authMiddleware';
import * as watchlistController from '../controllers/watchlistController';

const router = Router();

router.use(authenticate);

router.get('/', watchlistController.getWatchlist);
router.post('/', watchlistController.addToWatchlist);
router.delete('/:tmdbId', watchlistController.removeFromWatchlist);

export default router;
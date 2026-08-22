import { Router } from 'express';
import * as tvController from '../controllers/tvController';

const router = Router();

router.get('/popular', tvController.getPopular);
router.get('/on-the-air', tvController.getOnTheAir);
router.get('/genres', tvController.getAllGenres);
router.get('/genre/:genreId', tvController.getByGenre);
router.get('/search', tvController.search);
router.get('/:id/videos', tvController.getVideos);
router.get('/:id', tvController.getDetails);

export default router;
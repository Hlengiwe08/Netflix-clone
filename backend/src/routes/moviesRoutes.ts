import { Router } from 'express';
import * as moviesController from '../controllers/moviesController';

const router = Router();

router.get('/popular', moviesController.getPopular);
router.get('/now-playing', moviesController.getNowPlaying);
router.get('/upcoming', moviesController.getUpcoming);
router.get('/genres', moviesController.getAllGenres);
router.get('/genre/:genreId', moviesController.getByGenre);
router.get('/search', moviesController.search);
router.get('/:id/videos', moviesController.getVideos);
router.get('/:id', moviesController.getDetails);

export default router;
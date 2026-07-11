import { Router } from 'express';
import { authenticate } from '../middleware/authMiddleware';
import * as profileController from '../controllers/profileController';

const router = Router();

router.use(authenticate);

router.get('/', profileController.getProfiles);
router.post('/', profileController.createProfile);
router.delete('/:id', profileController.deleteProfile);

export default router;
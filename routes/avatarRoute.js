//avatarRoute.js
import { Router } from 'express';
import { avatarController as _avatarController, getAllAvatars } from '../controllers/avatarController.js';
const router = Router();

router.post("/", _avatarController);
router.get("/all", getAllAvatars);

export default router;
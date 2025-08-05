import { Router } from 'express';
const router = Router();
import  upload  from '../middleware/multerMiddleware.js'
import {
  getCurrentUser,
  getApplicationStats,
  updateUser,
} from '../controller/userController.js';
import { checkForTestUser} from "../middleware/authmiddleware.js";
import { authorizePermissions } from "../middleware/authmiddleware.js";
import {validateUpdateUserInput} from '../middleware/validationMiddleware.js';
router.get('/current-user', getCurrentUser);
router.get("/admin/app-stats", authorizePermissions("admin"), getApplicationStats);
router.patch(
  "/update-user",
  checkForTestUser,upload.single("avatar"),
  validateUpdateUserInput,
  updateUser
);
export default router;


import express from 'express';
import {
  deleteRecipe,
  generateRecipe,
  getMyRecipes,
  saveRecipe
} from '../controllers/recipeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/generate', generateRecipe);
router.post('/save', saveRecipe);
router.get('/my', getMyRecipes);
router.delete('/:id', deleteRecipe);

export default router;

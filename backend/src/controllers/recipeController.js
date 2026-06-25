import Recipe from '../models/Recipe.js';
import { generateContentWithGemini } from '../utils/geminiClient.js';

const normalizeIngredients = (ingredients) => {
  if (Array.isArray(ingredients)) {
    return ingredients.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof ingredients === 'string') {
    return ingredients
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const sanitizeRecipe = (recipe, fallbackIngredients) => {
  const title = typeof recipe.title === 'string' && recipe.title.trim()
    ? recipe.title.trim()
    : 'ChefAI Custom Recipe';

  const ingredientsList = Array.isArray(recipe.ingredientsList) && recipe.ingredientsList.length > 0
    ? recipe.ingredientsList.map((item) => String(item).trim()).filter(Boolean)
    : fallbackIngredients;

  const instructions = Array.isArray(recipe.instructions) && recipe.instructions.length > 0
    ? recipe.instructions.map((item) => String(item).trim()).filter(Boolean)
    : ['Prepare the ingredients.', 'Cook everything together until done.', 'Serve warm and enjoy.'];

  const difficulty = ['Easy', 'Medium', 'Hard'].includes(recipe.difficulty) ? recipe.difficulty : 'Easy';
  const cookingTime = typeof recipe.cookingTime === 'string' && recipe.cookingTime.trim()
    ? recipe.cookingTime.trim()
    : '30 minutes';

  return {
    title,
    ingredientsList,
    instructions,
    cookingTime,
    difficulty,
    imageUrl: recipe.imageUrl || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80'
  };
};

export const generateRecipe = async (req, res, next) => {
  try {
    const ingredientsList = normalizeIngredients(req.body.ingredients);

    if (ingredientsList.length === 0) {
      return res.status(400).json({ success: false, message: 'Please provide at least one ingredient.' });
    }

    const prompt = `Create a practical home-cooking recipe using these ingredients: ${ingredientsList.join(', ')}.
Return only valid JSON with this exact shape:
{
  "title": "string",
  "ingredientsList": ["string"],
  "instructions": ["string"],
  "cookingTime": "string",
  "difficulty": "Easy | Medium | Hard",
  "imageUrl": "string placeholder"
}
Rules:
- Use the given ingredients as the main ingredients.
- You may add basic pantry items like salt, pepper, oil, water, garlic, spices.
- Keep instructions clear and beginner-friendly.
- Use an Unsplash food image URL placeholder if imageUrl is needed.`;

    const content = await generateContentWithGemini(prompt);

    let parsedRecipe;

    try {
      parsedRecipe = JSON.parse(content);
    } catch (error) {
      return res.status(502).json({
        success: false,
        message: 'Gemini response was not valid JSON. Please try again.'
      });
    }

    const recipe = sanitizeRecipe(parsedRecipe, ingredientsList);

    return res.json({ success: true, recipe });
  } catch (error) {
    if (error.status === 401) {
      return res.status(401).json({ success: false, message: 'Invalid Gemini API key.' });
    }

    if (error.status === 400 || error.message?.toLowerCase().includes('model')) {
      return res.status(400).json({
        success: false,
        message: 'The configured Gemini model is not available. Change GEMINI_MODEL in backend/.env.'
      });
    }

    next(error);
  }
};

export const saveRecipe = async (req, res, next) => {
  try {
    const { title, ingredientsList, instructions, imageUrl, cookingTime, difficulty } = req.body;

    if (!title || !Array.isArray(ingredientsList) || !Array.isArray(instructions)) {
      return res.status(400).json({
        success: false,
        message: 'title, ingredientsList, and instructions are required.'
      });
    }

    const recipe = await Recipe.create({
      userId: req.user._id,
      title,
      ingredientsList,
      instructions,
      imageUrl,
      cookingTime,
      difficulty
    });

    res.status(201).json({ success: true, recipe });
  } catch (error) {
    next(error);
  }
};

export const getMyRecipes = async (req, res, next) => {
  try {
    const recipes = await Recipe.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: recipes.length, recipes });
  } catch (error) {
    next(error);
  }
};

export const deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findOne({ _id: req.params.id, userId: req.user._id });

    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }

    await recipe.deleteOne();
    res.json({ success: true, message: 'Recipe deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

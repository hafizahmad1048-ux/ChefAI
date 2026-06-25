import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      index: true
    },
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      maxlength: 120
    },
    ingredientsList: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: 'At least one ingredient is required'
      }
    },
    instructions: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: 'At least one instruction is required'
      }
    },
    cookingTime: {
      type: String,
      default: '30 minutes'
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Easy'
    },
    imageUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80'
    }
  },
  { timestamps: true }
);

recipeSchema.index({ userId: 1, createdAt: -1 });

const Recipe = mongoose.model('Recipe', recipeSchema);
export default Recipe;

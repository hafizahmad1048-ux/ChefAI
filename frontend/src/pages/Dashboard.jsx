import { useState } from 'react';
import { Save, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import Loader from '../components/Loader.jsx';
import RecipeCard from '../components/RecipeCard.jsx';

const exampleIngredients = [
  'chicken, rice, tomato, onion',
  'eggs, bread, cheese, spinach',
  'potato, peas, yogurt, spices'
];

const Dashboard = () => {
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleGenerate = async (event) => {
    event.preventDefault();

    if (!ingredients.trim()) {
      toast.error('Please enter ingredients first.');
      return;
    }

    setLoading(true);
    setRecipe(null);

    try {
      const { data } = await api.post('/recipes/generate', { ingredients });
      setRecipe(data.recipe);
      toast.success('Recipe generated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate recipe.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!recipe) return;

    setSaving(true);
    try {
      await api.post('/recipes/save', recipe);
      toast.success('Recipe saved to My Recipes!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save recipe.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 py-6">
      <section className="glass-panel overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-orange-300/20 bg-orange-300/10 px-4 py-2 text-sm text-orange-100">
              Dashboard
            </p>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              What ingredients do you have today?
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Enter ingredients separated by commas. ChefAI will generate a structured recipe with ingredients, steps, cooking time, and difficulty.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
            <p className="mb-3 text-sm font-semibold text-slate-300">Try examples:</p>
            <div className="flex flex-wrap gap-2">
              {exampleIngredients.map((item) => (
                <button
                  key={item}
                  className="rounded-full bg-white/10 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/15"
                  type="button"
                  onClick={() => setIngredients(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="mt-8 grid gap-4 md:grid-cols-[1fr_auto]">
          <input
            className="input-field"
            value={ingredients}
            onChange={(event) => setIngredients(event.target.value)}
            placeholder="Example: chicken, rice, garlic, tomato"
          />
          <button className="primary-btn" disabled={loading} type="submit">
            <Sparkles className="h-5 w-5" />
            {loading ? 'Generating...' : 'Generate Recipe'}
          </button>
        </form>
      </section>

      {loading && (
        <section className="glass-panel p-8">
          <Loader label="ChefAI is creating your recipe..." />
        </section>
      )}

      {recipe && (
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-200">Generated recipe</p>
              <h2 className="mt-2 text-3xl font-black">Ready to cook</h2>
            </div>
            <button className="primary-btn" onClick={handleSave} disabled={saving} type="button">
              <Save className="h-5 w-5" />
              {saving ? 'Saving...' : 'Save Recipe'}
            </button>
          </div>

          <RecipeCard recipe={recipe} />
        </section>
      )}
    </div>
  );
};

export default Dashboard;

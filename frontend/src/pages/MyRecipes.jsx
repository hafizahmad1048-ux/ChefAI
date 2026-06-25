import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import EmptyState from '../components/EmptyState.jsx';
import Loader from '../components/Loader.jsx';
import RecipeCard from '../components/RecipeCard.jsx';

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/recipes/my');
      setRecipes(data.recipes || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load recipes.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/recipes/${id}`);
      setRecipes((prev) => prev.filter((recipe) => recipe._id !== id));
      toast.success('Recipe deleted.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete recipe.');
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div className="space-y-8 py-6">
      <section>
        <p className="mb-4 inline-flex rounded-full border border-orange-300/20 bg-orange-300/10 px-4 py-2 text-sm text-orange-100">
          Saved collection
        </p>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">My Recipes</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Your saved AI-generated recipes are stored securely in MongoDB and linked to your account.
        </p>
      </section>

      {loading ? (
        <div className="glass-panel p-8">
          <Loader label="Loading saved recipes..." />
        </div>
      ) : recipes.length === 0 ? (
        <EmptyState
          title="No saved recipes yet"
          description="Generate a recipe from your Dashboard and click Save Recipe. It will appear here."
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} onDelete={handleDelete} compact />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRecipes;

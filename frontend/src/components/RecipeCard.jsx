import { Clock, Flame, Trash2 } from 'lucide-react';

const RecipeCard = ({ recipe, onDelete, compact = false }) => {
  return (
    <article className="glass-panel overflow-hidden">
      <div className="h-48 overflow-hidden">
        <img
          className="h-full w-full object-cover opacity-90 transition duration-500 hover:scale-105"
          src={recipe.imageUrl || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=80'}
          alt={recipe.title}
          loading="lazy"
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black tracking-tight">{recipe.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
                <Clock className="h-3.5 w-3.5 text-orange-300" /> {recipe.cookingTime || '30 minutes'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
                <Flame className="h-3.5 w-3.5 text-orange-300" /> {recipe.difficulty || 'Easy'}
              </span>
            </div>
          </div>

          {onDelete && (
            <button
              onClick={() => onDelete(recipe._id)}
              className="rounded-2xl border border-red-300/20 bg-red-500/10 p-3 text-red-200 transition hover:bg-red-500/20"
              title="Delete recipe"
              type="button"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-200">Ingredients</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {recipe.ingredientsList?.map((ingredient, index) => (
                <li key={`${ingredient}-${index}`} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-300" />
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-200">Instructions</h4>
            <ol className="space-y-3 text-sm text-slate-300">
              {recipe.instructions?.slice(0, compact ? 4 : recipe.instructions.length).map((step, index) => (
                <li key={`${step}-${index}`} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-orange-200">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;

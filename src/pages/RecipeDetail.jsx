import { useParams, Link } from "react-router-dom";
import { getRecipeById, recipes } from "@/data/recipes";
import { Clock, Users, Star, Printer, ArrowLeft, Heart, Lightbulb } from "lucide-react";
import { useState } from "react";
import RecipeCard from "@/components/RecipeCard";

const RecipeDetail = () => {
  const { id } = useParams();
  const recipe = getRecipeById(Number(id));

  const [favorited, setFavorited] = useState(() => {
    if (!recipe) return false;
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    return favs.includes(recipe.id);
  });

  if (!recipe) {
    return (
      <main className="py-20 text-center">
        <h1 className="section-heading mb-4">Recipe Not Found</h1>
        <Link to="/recipes" className="btn-primary">Browse Recipes</Link>
      </main>
    );
  }

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    const updated = favorited ? favs.filter((fId) => fId !== recipe.id) : [...favs, recipe.id];
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorited(!favorited);
  };

  const related = recipes.filter((r) => r.category === recipe.category && r.id !== recipe.id).slice(0, 4);

  return (
    <main className="py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/recipes" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to Recipes
        </Link>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden aspect-video mb-8">
          <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        </div>

        {/* Header */}
        <div className="mb-8">
          <span className="badge-category mb-3">{recipe.category}</span>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2 mb-4">{recipe.title}</h1>
          <p className="text-muted-foreground text-lg mb-4">{recipe.description}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {recipe.time}</span>
            <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {recipe.servings} servings</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-primary text-primary" /> {recipe.rating}</span>
            <span className="badge-difficulty">{recipe.difficulty}</span>
            <span>By {recipe.author}</span>
          </div>

          <div className="flex gap-3">
            <button onClick={toggleFavorite} className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${favorited ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-primary"}`}>
              <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
              {favorited ? "Saved" : "Save Recipe"}
            </button>
            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:border-primary transition-colors">
              <Printer className="h-4 w-4" /> Print
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Ingredients */}
          <div className="md:col-span-1">
            <h2 className="font-heading text-2xl font-bold mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary" />
                  <span className="text-sm text-card-foreground">{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="md:col-span-2">
            <h2 className="font-heading text-2xl font-bold mb-4">Instructions</h2>
            <ol className="space-y-4">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <p className="text-card-foreground pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Tips */}
        {recipe.tips.length > 0 && (
          <div className="bg-muted/50 rounded-xl p-6 mb-12">
            <h3 className="font-heading text-xl font-bold mb-3 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-accent" /> Chef's Tips
            </h3>
            <ul className="space-y-2">
              {recipe.tips.map((tip, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span> {tip}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="section-heading mb-6">Related Recipes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default RecipeDetail;

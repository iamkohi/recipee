import { getFeaturedRecipes } from "@/data/recipes";
import RecipeCard from "./RecipeCard";

const FeaturedSection = () => {
  const featured = getFeaturedRecipes();

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-3">Featured Recipes</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our most loved recipes, hand-picked for you
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;

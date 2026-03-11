import { useSearchParams } from "react-router-dom";
import { searchRecipes } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = searchRecipes(query);

  return (
    <main className="py-12 px-4">
      <div className="container mx-auto">
        <h1 className="section-heading mb-2">Search Results</h1>
        <p className="text-muted-foreground mb-8">
          {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
        </p>
        {results.length === 0 ? (
          <p className="text-center text-muted-foreground py-16">No recipes found. Try a different search term.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default SearchResults;

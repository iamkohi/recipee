import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { recipes, categories } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";
import { Search } from "lucide-react";

const Recipes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const [sortBy, setSortBy] = useState("newest");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = recipes;

    if (activeCategory !== "all") {
      result = result.filter(
        (r) => r.category.toLowerCase().replace(/\s+/g, "-") === activeCategory
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) => r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "time":
        return [...result].sort((a, b) => parseInt(a.time) - parseInt(b.time));
      case "rating":
        return [...result].sort((a, b) => b.rating - a.rating);
      default:
        return [...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
  }, [activeCategory, sortBy, search]);

  return (
    <main className="py-12 px-4">
      <div className="container mx-auto">
        <h1 className="section-heading mb-8">All Recipes</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="flex gap-3">
            <select
              value={activeCategory}
              onChange={(e) => setSearchParams({ category: e.target.value })}
              className="border border-border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="newest">Newest</option>
              <option value="time">Cooking Time</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-16">No recipes found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Recipes;

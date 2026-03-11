import { categories } from "@/data/recipes";
import CategoryCard from "@/components/CategoryCard";

const Categories = () => {
  return (
    <main className="py-12 px-4">
      <div className="container mx-auto">
        <h1 className="section-heading mb-3">Categories</h1>
        <p className="text-muted-foreground mb-8">Browse recipes by category</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} name={cat.name} slug={cat.slug} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Categories;

import { categories } from "@/data/recipes";
import CategoryCard from "./CategoryCard";

const CategoriesPreview = () => {
  return (
    <section className="py-16 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-3">Browse Categories</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Find exactly what you're craving
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} name={cat.name} slug={cat.slug} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesPreview;

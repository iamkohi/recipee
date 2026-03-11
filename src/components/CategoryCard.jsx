import { Link } from "react-router-dom";
import { recipes } from "@/data/recipes";

const CategoryCard = ({ name, slug }) => {
  const categoryRecipes = recipes.filter(
    (r) => r.category.toLowerCase() === name.toLowerCase()
  );
  const image = categoryRecipes[0]?.image;

  return (
    <Link
      to={`/recipes?category=${slug}`}
      className="group relative block rounded-lg overflow-hidden aspect-[3/2] shadow-card hover:shadow-card-hover transition-shadow duration-300"
    >
      {image && (
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover recipe-card-image"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors" />
      <div className="absolute inset-0 flex items-center justify-center">
        <h3 className="font-heading text-xl md:text-2xl font-bold text-card">{name}</h3>
      </div>
    </Link>
  );
};

export default CategoryCard;

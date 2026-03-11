import { Link } from "react-router-dom";
import { Clock, Star, Heart } from "lucide-react";
import { useState } from "react";

const RecipeCard = ({ recipe }) => {
  const [favorited, setFavorited] = useState(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    return favs.includes(recipe.id);
  });

  const toggleFavorite = (e) => {
    e.preventDefault();
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    const updated = favorited ? favs.filter((id) => id !== recipe.id) : [...favs, recipe.id];
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorited(!favorited);
  };

  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card group block bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-card-image w-full h-full object-cover"
          loading="lazy"
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card transition-colors"
        >
          <Heart className={`h-4 w-4 ${favorited ? "fill-primary text-primary" : "text-muted-foreground"}`} />
        </button>
        <span className="badge-category absolute bottom-3 left-3">{recipe.category}</span>
      </div>
      <div className="p-4">
        <h3 className="font-heading text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors mb-1">
          {recipe.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{recipe.description}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {recipe.time}
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" /> {recipe.rating}
          </span>
          <span className="badge-difficulty">{recipe.difficulty}</span>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
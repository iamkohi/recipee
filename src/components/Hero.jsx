import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Fresh ingredients on a rustic table"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-card mb-4 leading-tight">
          Easy Recipes for Everyday Cooking
        </h1>
        <p className="text-lg md:text-xl text-card/80 font-body mb-8">
          Simple meals anyone can cook
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/recipes" className="btn-primary text-center">
            Browse Recipes
          </Link>
          <Link to="/categories" className="btn-outline border-card text-card hover:bg-card hover:text-foreground text-center">
            Explore Categories
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;

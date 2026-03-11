import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading text-xl font-bold text-primary mb-3">Easy Recipes</h3>
          <p className="text-sm text-muted-foreground">
            Simple, delicious recipes for everyday cooking. Made with love.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-card-foreground mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/recipes", label: "Recipes" },
              { to: "/categories", label: "Categories" },
              { to: "/about", label: "About" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground hover:text-primary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-card-foreground mb-3">Categories</h4>
          <ul className="space-y-2 text-sm">
            {["Breakfast", "Lunch", "Dinner", "Dessert"].map((cat) => (
              <li key={cat}>
                <Link
                  to={`/recipes?category=${cat.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Easy Recipes. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

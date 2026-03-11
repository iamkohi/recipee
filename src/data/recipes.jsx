import pancakesImg from "@/assets/pancakes.png";
import caesarSaladImg from "@/assets/caesar-salad.jpg";
import garlicPastaImg from "@/assets/garlic-pasta.jpg";
import chocolateCakeImg from "@/assets/chocolate-cake.jpg";
import stirFryImg from "@/assets/stir-fry.jpg";
import smoothieImg from "@/assets/smoothie.jpg";
import grilledSalmonImg from "@/assets/grilled-salmon.jpg";
import buddhaBowlImg from "@/assets/buddha-bowl.jpg";


export const recipes = [
  {
    id: 1,
    title: "Classic Fluffy Pancakes",
    category: "Breakfast",
    time: "20 min",
    difficulty: "Easy",
    servings: 4,
    rating: 4.8,
    image: pancakesImg,
    description: "Light and fluffy pancakes perfect for a lazy weekend breakfast. Topped with maple syrup and fresh blueberries.",
    author: "Chef Maria",
    ingredients: ["1½ cups all-purpose flour", "3½ tsp baking powder", "1 tbsp sugar", "¼ tsp salt", "1¼ cups milk", "1 egg", "3 tbsp melted butter", "Fresh blueberries"],
    steps: ["In a large bowl, sift together flour, baking powder, sugar, and salt.", "Make a well in the center and pour in milk, egg, and melted butter. Mix until smooth.", "Heat a lightly oiled griddle over medium-high heat.", "Pour batter onto the griddle, using approximately ¼ cup for each pancake.", "Cook until bubbles form on the surface, then flip and cook until golden brown.", "Serve hot with maple syrup and fresh blueberries."],
    tips: ["Don't overmix the batter — lumps are okay!", "Let the batter rest for 5 minutes for fluffier pancakes.", "Use a non-stick pan for best results."],
    featured: true,
    createdAt: "2026-03-01",
  },
  {
    id: 2,
    title: "Caesar Salad",
    category: "Lunch",
    time: "15 min",
    difficulty: "Easy",
    servings: 2,
    rating: 4.5,
    image: caesarSaladImg,
    description: "A classic Caesar salad with crisp romaine, homemade croutons, and parmesan cheese.",
    author: "Chef Antonio",
    ingredients: ["1 large head romaine lettuce", "½ cup croutons", "¼ cup parmesan cheese", "2 tbsp Caesar dressing", "1 lemon", "Salt and pepper to taste"],
    steps: ["Wash and chop romaine lettuce into bite-sized pieces.", "Toss lettuce with Caesar dressing.", "Top with croutons and shaved parmesan.", "Squeeze fresh lemon juice over the salad.", "Season with salt and pepper to taste."],
    tips: ["Use freshly grated parmesan for the best flavor.", "Make your own croutons by toasting cubed bread with olive oil and garlic."],
    featured: true,
    createdAt: "2026-03-02",
  },
  {
    id: 3,
    title: "Creamy Garlic Pasta",
    category: "Dinner",
    time: "30 min",
    difficulty: "Medium",
    servings: 4,
    rating: 4.9,
    image: garlicPastaImg,
    description: "Rich and creamy garlic pasta with fresh herbs and parmesan. A comforting weeknight dinner.",
    author: "Chef Maria",
    ingredients: ["400g spaghetti", "4 cloves garlic, minced", "1 cup heavy cream", "½ cup parmesan cheese", "2 tbsp butter", "Fresh parsley", "Salt and pepper"],
    steps: ["Cook spaghetti according to package directions. Reserve 1 cup pasta water.", "In a large skillet, melt butter and sauté garlic until fragrant.", "Add heavy cream and bring to a simmer.", "Toss in cooked pasta, adding pasta water as needed.", "Stir in parmesan cheese until melted and creamy.", "Garnish with fresh parsley and serve immediately."],
    tips: ["Reserve pasta water — it's the secret to a silky sauce.", "Don't let the garlic burn; keep heat at medium."],
    featured: true,
    createdAt: "2026-03-03",
  },
  {
    id: 4,
    title: "Chocolate Lava Cake",
    category: "Dessert",
    time: "25 min",
    difficulty: "Medium",
    servings: 2,
    rating: 4.9,
    image: chocolateCakeImg,
    description: "Decadent chocolate lava cake with a gooey molten center. An impressive dessert that's easier than you think.",
    author: "Chef Sophie",
    ingredients: ["4 oz dark chocolate", "½ cup butter", "1 cup powdered sugar", "2 eggs", "2 egg yolks", "6 tbsp flour", "Cocoa powder for dusting"],
    steps: ["Preheat oven to 425°F. Grease ramekins and dust with cocoa powder.", "Melt chocolate and butter together in a microwave or double boiler.", "Stir in powdered sugar until smooth.", "Whisk in eggs and egg yolks, then fold in flour.", "Divide batter between ramekins.", "Bake for 12-14 minutes until edges are firm but center is soft.", "Let cool for 1 minute, then invert onto plates. Dust with powdered sugar."],
    tips: ["Timing is everything — overbaking will lose the molten center.", "You can prepare the batter ahead and refrigerate; add 2 minutes to bake time."],
    featured: true,
    createdAt: "2026-03-04",
  },
  {
    id: 5,
    title: "Veggie Stir-Fry",
    category: "Quick Meals",
    time: "15 min",
    difficulty: "Easy",
    servings: 3,
    rating: 4.3,
    image: stirFryImg,
    description: "Colorful and healthy vegetable stir-fry with a savory soy-ginger sauce. Ready in 15 minutes!",
    author: "Chef Lin",
    ingredients: ["2 bell peppers, sliced", "1 cup broccoli florets", "1 cup snap peas", "2 tbsp soy sauce", "1 tbsp sesame oil", "1 tsp fresh ginger, grated", "2 cloves garlic, minced", "Sesame seeds"],
    steps: ["Heat sesame oil in a wok or large skillet over high heat.", "Add garlic and ginger, stir for 30 seconds.", "Add all vegetables and stir-fry for 4-5 minutes until crisp-tender.", "Pour in soy sauce and toss to coat evenly.", "Serve over steamed rice and garnish with sesame seeds."],
    tips: ["Cut vegetables to similar sizes for even cooking.", "Keep the heat high for the best stir-fry texture."],
    featured: true,
    createdAt: "2026-03-05",
  },
  {
    id: 6,
    title: "Berry Smoothie Bowl",
    category: "Breakfast",
    time: "10 min",
    difficulty: "Easy",
    servings: 1,
    rating: 4.6,
    image: smoothieImg,
    description: "A thick and refreshing berry smoothie bowl topped with granola, fresh fruit, and a drizzle of honey.",
    author: "Chef Maria",
    ingredients: ["1 cup frozen mixed berries", "1 banana", "½ cup Greek yogurt", "¼ cup almond milk", "Granola", "Fresh berries for topping", "Honey"],
    steps: ["Blend frozen berries, banana, yogurt, and almond milk until thick and smooth.", "Pour into a bowl.", "Top with granola, fresh berries, and a drizzle of honey.", "Serve immediately."],
    tips: ["Use frozen fruit for a thicker consistency.", "Add a scoop of protein powder for extra nutrition."],
    featured: true,
    createdAt: "2026-03-06",
  },
  {
    id: 7,
    title: "Grilled Salmon with Asparagus",
    category: "Dinner",
    time: "35 min",
    difficulty: "Medium",
    servings: 2,
    rating: 4.7,
    image: grilledSalmonImg,
    description: "Perfectly grilled salmon fillet with roasted asparagus and a lemon-butter sauce.",
    author: "Chef Antonio",
    ingredients: ["2 salmon fillets", "1 bunch asparagus", "2 tbsp olive oil", "2 tbsp butter", "1 lemon", "2 cloves garlic", "Fresh thyme", "Salt and pepper"],
    steps: ["Preheat grill to medium-high heat.", "Season salmon with olive oil, salt, pepper, and thyme.", "Toss asparagus with olive oil, salt, and pepper.", "Grill salmon skin-side down for 5-6 minutes per side.", "Grill asparagus for 3-4 minutes, turning occasionally.", "Melt butter with minced garlic and lemon juice for the sauce.", "Plate salmon and asparagus, drizzle with lemon-butter sauce."],
    tips: ["Let salmon come to room temperature before grilling.", "Don't move the fish too early — it will release naturally when ready."],
    featured: false,
    createdAt: "2026-03-07",
  },
  {
    id: 8,
    title: "Buddha Bowl",
    category: "Vegetarian",
    time: "30 min",
    difficulty: "Easy",
    servings: 2,
    rating: 4.5,
    image: buddhaBowlImg,
    description: "A nourishing Buddha bowl with quinoa, roasted vegetables, chickpeas, and creamy tahini dressing.",
    author: "Chef Sophie",
    ingredients: ["1 cup quinoa", "1 can chickpeas, drained", "1 avocado", "1 cup roasted vegetables", "¼ cup red onion, sliced", "2 tbsp tahini", "1 tbsp lemon juice", "1 tbsp olive oil", "Salt and pepper"],
    steps: ["Cook quinoa according to package directions.", "Roast chickpeas and vegetables at 400°F for 20 minutes.", "Whisk together tahini, lemon juice, olive oil, and water for dressing.", "Divide quinoa between bowls.", "Top with roasted vegetables, chickpeas, sliced avocado, and red onion.", "Drizzle with tahini dressing and serve."],
    tips: ["Meal prep the quinoa and roasted veggies ahead of time.", "Swap any vegetables based on what's in season."],
    featured: false,
    createdAt: "2026-03-08",
  },
];

export const categories = [
  { name: "Breakfast", slug: "breakfast" },
  { name: "Lunch", slug: "lunch" },
  { name: "Dinner", slug: "dinner" },
  { name: "Dessert", slug: "dessert" },
  { name: "Vegetarian", slug: "vegetarian" },
  { name: "Quick Meals", slug: "quick-meals" },
];

export function getRecipesByCategory(category) {
  return recipes.filter((r) => r.category.toLowerCase() === category.toLowerCase());
}

export function getRecipeById(id) {
  return recipes.find((r) => r.id === id);
}

export function getFeaturedRecipes() {
  return recipes.filter((r) => r.featured);
}

export function searchRecipes(query) {
  const q = query.toLowerCase();
  return recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.ingredients.some((i) => i.toLowerCase().includes(q))
  );
}

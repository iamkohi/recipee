const About = () => {
  return (
    <main className="py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <h1 className="section-heading mb-6">About Easy Recipes</h1>
        <div className="prose prose-lg text-card-foreground space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Easy Recipes is a passion project dedicated to making home cooking accessible to everyone. We believe that delicious meals don't need to be complicated — they just need love and good ingredients.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our collection features carefully tested recipes from talented home cooks and professional chefs. From quick weeknight dinners to impressive desserts, we've got something for every skill level and occasion.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you're a seasoned cook or just getting started in the kitchen, our step-by-step instructions and chef tips will guide you to success every time.
          </p>
          <h2 className="font-heading text-2xl font-bold text-foreground pt-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To inspire people to cook more at home by providing simple, reliable recipes that anyone can follow. Good food brings people together, and we want to be part of that story.
          </p>
        </div>
      </div>
    </main>
  );
};

export default About;

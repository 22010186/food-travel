type TextHeroProps = {
  children?: React.ReactNode;
  heroOne: string;
  heroTwo: string;
  description: string;
};

const TextHero = ({
  children,
  heroOne,
  heroTwo,
  description,
}: TextHeroProps) => {
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {heroOne}{" "}
            <span className="bg-clip-text text-transparent bg-(image:--gradient-sunset)">
              {heroTwo}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {children}
      </div>
    </section>
  );
};

export default TextHero;

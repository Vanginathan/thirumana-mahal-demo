
"PageHero.tsx"
import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

const PageHero = ({ title, subtitle }: PageHeroProps) => {
  return (
    <section className="bg-foreground py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-10 text-center">
        <div className="w-12 h-px bg-primary mx-auto mb-4" />
        <h1 className="font-playfair text-3xl md:text-5xl font-bold text-primary-foreground mb-3">{title}</h1>
        {subtitle && <p className="font-lora text-secondary/70 text-lg italic">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHero;

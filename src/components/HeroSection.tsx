
"HeroSection.tsx"
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-wedding-hall.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src={heroImg}
        alt="Sri Velavan Thirumana Mahal grand interior"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-3xl mx-auto animate-fade-up">
        {/* Decorative line */}
        <div className="w-16 h-px bg-primary mx-auto mb-6" />

        <h1 className="font-playfair text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-4">
          Sri Velavan<br />Thirumana Mahal
        </h1>

        <p className="font-lora text-lg md:text-xl text-primary-foreground/80 italic mb-10">
          Where Dreams Become Timeless Memories
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/gallery"
            className="font-poppins text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-8 py-4 rounded-sm hover:bg-gold-dark transition-all hover:-translate-y-0.5"
          >
            View Gallery
          </Link>
          <Link
            to="/availability"
            className="font-poppins text-xs font-semibold uppercase tracking-wider border-2 border-primary-foreground text-primary-foreground px-8 py-4 rounded-sm hover:bg-primary-foreground hover:text-foreground transition-all hover:-translate-y-0.5"
          >
            Check Availability
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={28} className="text-primary-foreground/60" />
      </div>
    </section>
  );
};

export default HeroSection;

import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { HALL, generateWhatsAppLink } from "@/lib/constants";

const PackagesSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">Our Packages</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Choose the perfect package for your celebration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HALL.packages.map((pkg) => {
            const isPopular = (pkg as any).popular;
            return (
              <div
                key={pkg.name}
                className={`relative rounded-lg p-8 border flex flex-col ${
                  isPopular
                    ? "gradient-gold border-primary shadow-lg md:scale-105 z-10"
                    : "bg-card border-secondary"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-primary-foreground font-poppins text-[10px] font-semibold uppercase tracking-wider px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <div className="text-center mb-6">
                  <h3 className={`font-playfair text-xl font-semibold mb-2 ${isPopular ? "text-foreground" : "text-foreground"}`}>
                    {pkg.name}
                  </h3>
                  <div className={`font-playfair text-4xl font-bold ${isPopular ? "text-foreground" : "text-primary"}`}>
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </div>
                  <span className="font-poppins text-xs text-muted-foreground uppercase">per event</span>
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check size={16} className={`mt-0.5 shrink-0 ${isPopular ? "text-foreground" : "text-primary"}`} />
                      <span className={`text-sm ${isPopular ? "text-foreground/80" : "text-brown-mid"}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={generateWhatsAppLink(`Hi, I'm interested in the ${pkg.name} package (₹${pkg.price.toLocaleString("en-IN")}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-poppins text-xs font-semibold uppercase tracking-wider py-3 rounded-sm transition-all hover:-translate-y-0.5 ${
                    isPopular
                      ? "bg-foreground text-primary-foreground hover:bg-foreground/90"
                      : "bg-primary text-primary-foreground hover:bg-gold-dark"
                  }`}
                >
                  Get This Package
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;


"ServicesPreview.tsx"
import { Link } from "react-router-dom";
import { Building2, UtensilsCrossed, Flower2, Car, Zap, Heart } from "lucide-react";
import { HALL } from "@/lib/constants";

const iconMap: Record<string, any> = { Building2, UtensilsCrossed, Flower2, Car, Zap, Heart };

const ServicesPreview = () => {
  const previewServices = HALL.services.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">Our Services</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Everything you need for a perfect wedding, all under one roof.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewServices.map((service) => {
            const Icon = iconMap[service.icon] || Building2;
            return (
              <div
                key={service.name}
                className="bg-card border border-secondary rounded-lg p-8 text-center hover:border-primary hover:shadow-md transition-all hover:-translate-y-1"
              >
                <Icon size={48} className="text-primary mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">{service.name}</h3>
                <p className="text-brown-mid text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="font-poppins text-xs font-semibold uppercase tracking-wider border-2 border-primary text-primary px-8 py-3 rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;

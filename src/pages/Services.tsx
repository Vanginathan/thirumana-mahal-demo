"Services.tsx"
import { Building2, UtensilsCrossed, Flower2, Car, Zap, Heart, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import PackagesSection from "@/components/PackagesSection";
import { HALL } from "@/lib/constants";

const iconMap: Record<string, any> = { Building2, UtensilsCrossed, Flower2, Car, Zap, Heart };

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHero title="Our Services" subtitle="Everything for your perfect day" />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HALL.services.map((service) => {
              const Icon = iconMap[service.icon] || Building2;
              return (
                <div
                  key={service.name}
                  className="bg-card border border-secondary rounded-lg p-8 hover:border-primary hover:shadow-md transition-all hover:-translate-y-1"
                >
                  <Icon size={48} className="text-primary mb-4" strokeWidth={1.5} />
                  <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">{service.name}</h3>
                  <p className="text-brown-mid text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PackagesSection />

      {/* CTA */}
      <section className="py-12 bg-card text-center">
        <div className="container mx-auto px-5">
          <h2 className="font-playfair text-2xl md:text-3xl font-semibold text-foreground mb-4">Need a Custom Package?</h2>
          <p className="text-brown-mid mb-6">Tell us your requirements and we'll create a package just for you.</p>
          <a
            href="https://wa.me/919812345678?text=Hi%2C%20I%20need%20a%20custom%20package%20for%20my%20wedding."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-poppins text-xs font-semibold uppercase tracking-wider bg-whatsapp text-primary-foreground px-8 py-3 rounded-sm hover:opacity-90 transition-opacity"
          >
            Get Custom Quote
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Services;

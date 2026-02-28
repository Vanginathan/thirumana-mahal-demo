
"LocationSection.tsx"
import { MapPin, Clock } from "lucide-react";
import { HALL } from "@/lib/constants";

const LocationSection = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">Find Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-lg overflow-hidden border border-secondary aspect-video">
            <iframe
              src={HALL.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sri Velavan Thirumana Mahal Location"
            />
          </div>

          {/* Address card */}
          <div className="flex flex-col justify-center">
            <div className="bg-background rounded-lg p-8 border border-secondary">
              <div className="flex items-start gap-3 mb-6">
                <MapPin size={20} className="text-primary mt-1 shrink-0" />
                <div>
                  <h4 className="font-poppins text-sm font-semibold text-foreground mb-1">Address</h4>
                  <p className="text-brown-mid text-sm">{HALL.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <Clock size={20} className="text-primary mt-1 shrink-0" />
                <div>
                  <h4 className="font-poppins text-sm font-semibold text-foreground mb-1">Working Hours</h4>
                  <p className="text-brown-mid text-sm">Monday – Sunday: 9:00 AM – 8:00 PM</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(HALL.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center font-poppins text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground py-3 rounded-sm hover:bg-gold-dark transition-colors"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;

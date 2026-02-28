
"Footer.tsx"
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { HALL } from "@/lib/constants";

const Footer = () => {
  return (
    <footer className="bg-foreground text-secondary py-16">
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold text-primary mb-4">{HALL.name}</h3>
            <p className="text-secondary/80 font-lora text-sm leading-relaxed">
              {HALL.tagline}. The finest wedding venue in Chinnasalem with over {HALL.eventsHosted}+ events hosted since {HALL.established}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins text-xs font-semibold uppercase tracking-widest text-primary mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Gallery", "Services", "Availability", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={`/${link.toLowerCase()}`}
                  className="font-poppins text-sm text-secondary/70 hover:text-primary transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins text-xs font-semibold uppercase tracking-widest text-primary mb-6">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-primary mt-1 shrink-0" />
                <span className="font-poppins text-sm text-secondary/70">{HALL.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-primary mt-1 shrink-0" />
                <span className="font-poppins text-sm text-secondary/70">{HALL.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1 shrink-0" />
                <span className="font-poppins text-sm text-secondary/70">{HALL.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary/20 mt-12 pt-8 text-center">
          <p className="font-poppins text-xs text-secondary/50">
            © {new Date().getFullYear()} {HALL.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

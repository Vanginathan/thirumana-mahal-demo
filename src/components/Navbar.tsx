import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { HALL } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "./ui/button";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { label: t("nav.home"), path: "/" },
    { label: t("nav.gallery"), path: "/gallery" },
    { label: t("nav.services"), path: "/services" },
    { label: t("nav.availability"), path: "/availability" },
    { label: t("nav.contact"), path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-secondary shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-5 md:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-playfair text-lg md:text-xl font-bold text-primary">
            {HALL.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-poppins text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.path ? "text-primary" : "text-foreground"
                }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Language Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "ta" : "en")}
            className="flex items-center gap-2"
          >
            <Globe className="h-4 w-4" />
            {language === "en" ? "தமிழ்" : "English"}
          </Button>

          <Link
            to="/contact"
            className="font-poppins text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-6 py-3 rounded-sm hover:bg-gold-dark transition-colors"
          >
            {t("nav.bookNow")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden fixed inset-0 top-16 bg-card z-40 flex flex-col p-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`font-poppins text-lg font-medium py-4 border-b border-secondary transition-colors ${location.pathname === link.path ? "text-primary" : "text-foreground"
                }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile Language Toggle */}
          <Button
            variant="ghost"
            onClick={() => {
              setLanguage(language === "en" ? "ta" : "en");
              setOpen(false);
            }}
            className="mt-4 flex items-center justify-center gap-2"
          >
            <Globe className="h-4 w-4" />
            {language === "en" ? "தமிழ்" : "English"}
          </Button>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 font-poppins text-sm font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-6 py-4 rounded-sm text-center hover:bg-gold-dark transition-colors"
          >
            {t("nav.bookNow")}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
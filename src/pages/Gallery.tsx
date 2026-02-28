


"Gallery.tsx"
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import galleryStage from "@/assets/gallery-stage.jpg";
import galleryDining from "@/assets/gallery-dining.jpg";
import galleryExterior from "@/assets/gallery-exterior.jpg";
import galleryDecoration from "@/assets/gallery-decoration.jpg";
import galleryParking from "@/assets/gallery-parking.jpg";
import heroImg from "@/assets/hero-wedding-hall.jpg";

const allPhotos = [
  { src: galleryStage, alt: "Stage decoration", category: "Stage" },
  { src: galleryDining, alt: "Dining hall", category: "Dining Hall" },
  { src: galleryExterior, alt: "Hall exterior", category: "Exterior" },
  { src: galleryDecoration, alt: "Floral decoration", category: "Decoration" },
  { src: galleryParking, alt: "Parking area", category: "Parking" },
  { src: heroImg, alt: "Grand hall interior", category: "Stage" },
];

const categories = ["All", "Stage", "Dining Hall", "Exterior", "Decoration", "Parking"];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? allPhotos : allPhotos.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHero title="Our Beautiful Hall" subtitle="A visual tour of our venue" />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5 md:px-10">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-poppins text-xs font-semibold uppercase tracking-wider px-5 py-2 rounded-full transition-colors ${filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "border border-secondary text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {filtered.map((photo, i) => (
              <div
                key={i}
                onClick={() => setLightbox(i)}
                className="aspect-[4/3] rounded-lg overflow-hidden cursor-pointer group"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <img
            src={filtered[lightbox].src}
            alt={filtered[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-primary-foreground font-poppins text-sm font-semibold"
          >
            ✕ Close
          </button>
        </div>
      )}

      {/* CTA */}
      <section className="py-12 bg-card text-center">
        <div className="container mx-auto px-5">
          <h2 className="font-playfair text-2xl md:text-3xl font-semibold text-foreground mb-4">Love What You See?</h2>
          <p className="text-brown-mid mb-6">Let's plan your perfect celebration together.</p>
          <a
            href="https://wa.me/919812345678?text=Hello%2C%20I%20love%20your%20hall!%20I%20want%20to%20book."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-poppins text-xs font-semibold uppercase tracking-wider bg-whatsapp text-primary-foreground px-8 py-3 rounded-sm hover:opacity-90 transition-opacity"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Gallery;

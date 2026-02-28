
"GalleryPreview.tsx"
import { Link } from "react-router-dom";
import galleryStage from "@/assets/gallery-stage.jpg";
import galleryDining from "@/assets/gallery-dining.jpg";
import galleryExterior from "@/assets/gallery-exterior.jpg";
import galleryDecoration from "@/assets/gallery-decoration.jpg";
import galleryParking from "@/assets/gallery-parking.jpg";
import heroImg from "@/assets/hero-wedding-hall.jpg";

const photos = [
  { src: galleryStage, alt: "Stage decoration" },
  { src: galleryDining, alt: "Dining hall" },
  { src: galleryExterior, alt: "Hall exterior" },
  { src: galleryDecoration, alt: "Floral decoration" },
  { src: galleryParking, alt: "Parking area" },
  { src: heroImg, alt: "Grand hall interior" },
];

const GalleryPreview = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">Our Beautiful Hall</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Take a glimpse at our elegant venue and stunning decorations.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer"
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

        <div className="text-center mt-10">
          <Link
            to="/gallery"
            className="font-poppins text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground px-8 py-3 rounded-sm hover:bg-gold-dark transition-colors"
          >
            View All Photos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;

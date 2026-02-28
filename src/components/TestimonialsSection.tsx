
"TestimonialsSection.tsx"
import { Star, Quote } from "lucide-react";
import { HALL } from "@/lib/constants";

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">What Our Guests Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {HALL.testimonials.map((t, i) => (
            <div key={i} className="bg-background border-l-4 border-primary rounded-lg p-6">
              <Quote size={24} className="text-primary/30 mb-3" />
              <p className="font-lora italic text-brown-mid mb-4 leading-relaxed">"{t.text}"</p>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="font-poppins text-sm font-semibold text-foreground">{t.author}</p>
              <p className="font-poppins text-xs text-muted-foreground">{t.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

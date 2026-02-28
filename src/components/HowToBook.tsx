
"HowToBook.tsx"
import { CalendarCheck, MessageCircle, CheckCircle } from "lucide-react";

const steps = [
  { icon: CalendarCheck, step: "01", title: "Check Date", desc: "Browse our availability calendar to find your perfect date." },
  { icon: MessageCircle, step: "02", title: "Send Inquiry", desc: "Reach out via WhatsApp or our contact form with your details." },
  { icon: CheckCircle, step: "03", title: "Confirm Booking", desc: "We'll confirm your date and finalize your celebration plans." },
];

const HowToBook = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-4">How to Book</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Three simple steps to secure your dream venue.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-20 h-20 rounded-full bg-background border-2 border-primary flex items-center justify-center mx-auto mb-4">
                <s.icon size={32} className="text-primary" strokeWidth={1.5} />
              </div>
              <span className="font-poppins text-xs font-semibold text-primary uppercase tracking-wider">{s.step}</span>
              <h3 className="font-playfair text-xl font-semibold text-foreground mt-2 mb-2">{s.title}</h3>
              <p className="text-brown-mid text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToBook;

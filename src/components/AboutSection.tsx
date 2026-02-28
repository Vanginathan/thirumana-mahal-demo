"AboutSection.tsx"
import { Users, Award, CalendarHeart } from "lucide-react";
import { HALL } from "@/lib/constants";

const stats = [
  { icon: Users, value: `${HALL.capacity}+`, label: "Guest Capacity" },
  { icon: Award, value: `${new Date().getFullYear() - HALL.established}+`, label: "Years Experience" },
  { icon: CalendarHeart, value: `${HALL.eventsHosted}+`, label: "Events Hosted" },
];

const AboutSection = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-5 md:px-10">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-4 md:p-8 rounded-lg border border-secondary bg-background">
              <stat.icon size={32} className="text-primary mx-auto mb-3" />
              <div className="font-playfair text-2xl md:text-4xl font-bold text-foreground">{stat.value}</div>
              <div className="font-poppins text-xs uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* About text */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-12 h-px bg-primary mx-auto mb-4" />
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-foreground mb-6">About Our Hall</h2>
          <p className="text-brown-mid leading-relaxed">
            Located in the heart of Chinnasalem, Sri Velavan Thirumana Mahal has been creating beautiful wedding memories since {HALL.established}.
            With a passion for excellence, our team ensures every detail of your special day is handled with care.
            From elegant decorations to world-class catering, we transform your vision into reality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

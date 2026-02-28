

"Availability.tsx"
import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import { generateWhatsAppLink } from "@/lib/constants";

// Demo booked dates
const bookedDates = new Set([
  "2026-03-07", "2026-03-14", "2026-03-21", "2026-03-28",
  "2026-04-05", "2026-04-11", "2026-04-18",
]);

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const Availability = () => {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selected, setSelected] = useState<string | null>(null);

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: (number | null)[] = Array(firstDay).fill(null);
    for (let d = 1; d <= daysInMonth; d++) result.push(d);
    return result;
  }, [month, year]);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const getDateStr = (day: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const isPast = (day: number) => new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHero title="Check Available Dates" subtitle="Plan your celebration on the perfect day" />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5 md:px-10 max-w-lg">
          {/* Legend */}
          <div className="flex justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-available" />
              <span className="font-poppins text-xs text-muted-foreground">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-booked" />
              <span className="font-poppins text-xs text-muted-foreground">Booked</span>
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-card border border-secondary rounded-lg p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 hover:text-primary transition-colors"><ChevronLeft size={20} /></button>
              <h3 className="font-playfair text-xl font-semibold text-foreground">{MONTHS[month]} {year}</h3>
              <button onClick={nextMonth} className="p-2 hover:text-primary transition-colors"><ChevronRight size={20} /></button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center font-poppins text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{d}</div>
              ))}
            </div>

            {/* Date grid */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, i) => {
                if (day === null) return <div key={i} />;
                const dateStr = getDateStr(day);
                const past = isPast(day);
                const isBooked = bookedDates.has(dateStr);
                const isToday = dateStr === getDateStr(today.getDate()) && month === today.getMonth() && year === today.getFullYear();
                const isSelected = selected === dateStr;

                return (
                  <button
                    key={i}
                    disabled={past || isBooked}
                    onClick={() => setSelected(dateStr)}
                    className={`aspect-square rounded-full flex items-center justify-center text-sm font-poppins transition-all ${past ? "opacity-30 cursor-not-allowed" :
                        isBooked ? "bg-booked text-primary-foreground opacity-70 cursor-not-allowed" :
                          isSelected ? "bg-primary text-primary-foreground scale-110" :
                            isToday ? "ring-2 ring-primary text-foreground hover:bg-primary/10" :
                              "text-foreground hover:bg-available/20 cursor-pointer"
                      }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected date message */}
          {selected && (
            <div className="mt-6 bg-card border border-primary rounded-lg p-6 text-center animate-fade-up">
              <p className="text-foreground font-semibold mb-2">✓ This date is available!</p>
              <p className="text-brown-mid text-sm mb-4">Contact us to book {selected}.</p>
              <a
                href={generateWhatsAppLink(`Hi, I want to book the hall on ${selected}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-poppins text-xs font-semibold uppercase tracking-wider bg-whatsapp text-primary-foreground px-6 py-3 rounded-sm hover:opacity-90 transition-opacity"
              >
                Book via WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Availability;

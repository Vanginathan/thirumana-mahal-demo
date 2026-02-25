import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import { HALL, generateWhatsAppLink } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", email: "", weddingDate: "", guests: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({ title: "Inquiry Sent!", description: "We will contact you within 2 hours." });
      setForm({ name: "", phone: "", email: "", weddingDate: "", guests: "", message: "" });
    }, 1000);
  };

  const inputClass = "w-full h-13 border border-secondary rounded-sm bg-card px-4 py-3 font-lora text-base text-foreground focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";
  const labelClass = "font-poppins text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1.5 block";

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Contact form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className={labelClass}>Your Name *</label>
                <input className={inputClass} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Enter your full name" />
              </div>
              <div>
                <label className={labelClass}>Phone Number *</label>
                <input className={inputClass} type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input className={inputClass} type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Wedding Date</label>
                  <input className={inputClass} type="date" value={form.weddingDate} onChange={e => setForm({ ...form, weddingDate: e.target.value })} />
                </div>
                <div>
                  <label className={labelClass}>Guest Count</label>
                  <input className={inputClass} type="number" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} placeholder="200" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Message</label>
                <textarea className={`${inputClass} min-h-[120px] resize-y`} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your event..." />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full font-poppins text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground py-4 rounded-sm hover:bg-gold-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? "Sending..." : <><Send size={14} /> Send Inquiry</>}
              </button>
            </form>

            {/* Contact info */}
            <div className="space-y-6">
              <div className="bg-card border border-secondary rounded-lg p-8">
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-6">Get in Touch</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-poppins text-sm font-semibold text-foreground">Phone</p>
                      <p className="text-brown-mid text-sm">{HALL.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-poppins text-sm font-semibold text-foreground">WhatsApp</p>
                      <p className="text-brown-mid text-sm">{HALL.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-poppins text-sm font-semibold text-foreground">Address</p>
                      <p className="text-brown-mid text-sm">{HALL.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-poppins text-sm font-semibold text-foreground">Hours</p>
                      <p className="text-brown-mid text-sm">Mon – Sun: 9:00 AM – 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick actions */}
              <div className="grid grid-cols-1 gap-3">
                <a href={`tel:${HALL.phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 font-poppins text-xs font-semibold uppercase tracking-wider border-2 border-primary text-primary py-3 rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Phone size={14} /> Call Now
                </a>
                <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 font-poppins text-xs font-semibold uppercase tracking-wider bg-whatsapp text-primary-foreground py-3 rounded-sm hover:opacity-90 transition-opacity">
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="pb-0">
        <iframe
          src={HALL.googleMapsEmbedUrl}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        />
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Contact;

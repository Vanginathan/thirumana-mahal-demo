
"WhatsAppFloat.tsx"
import { MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/constants";

const WhatsAppFloat = () => {
  return (
    <a
      href={generateWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-whatsapp text-primary-foreground rounded-full px-5 py-3 shadow-lg animate-pulse-slow hover:scale-105 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={22} fill="currentColor" />
      <span className="font-poppins text-sm font-semibold hidden sm:inline">Chat with us</span>
    </a>
  );
};

export default WhatsAppFloat;

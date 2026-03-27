import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/5541984370981"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-2xl flex items-center justify-center hard-shadow-cta hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
    style={{ backgroundColor: "#25D366" }}
    aria-label="WhatsApp"
  >
    <MessageCircle className="w-8 h-8 text-white" />
  </a>
);

export default WhatsAppButton;

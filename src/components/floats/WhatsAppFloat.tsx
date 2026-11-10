// src/components/WhatsAppFloat.tsx
import { IconWhatsApp } from "@/components/icons/Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/50663309423?text=Hola%2C%20estoy%20interesado%20en%20agendar%20una%20clase"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#C20768] hover:bg-[#a8065a] text-white grid place-items-center shadow-lg shadow-[#C20768]/30 transition-colors"
    >
      <IconWhatsApp />
    </a>
  );
}
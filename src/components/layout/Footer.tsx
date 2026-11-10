// src/components/layout/Footer.tsx
import { LogoHeader } from "@/components/icons/Assets";

export default function Footer() {
  return (
    <footer className="relative bg-[#1B1518] overflow-hidden">
      {/* Decorative rings — top right */}
      <div className="absolute right-0 top-0 h-full w-1/2 pointer-events-none select-none flex items-center justify-end">
        <img
          src="/assets/rings.svg"
          alt=""
          className="h-[140%] w-auto max-w-none opacity-90 translate-x-1/4"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-start justify-between gap-8">
        {/* Left */}
        <div className="space-y-4">
          <LogoHeader textColor="#FFFFFF" className="h-12 w-auto" />
          <div className="text-sm text-[#F3ECE4]/60 space-y-1">
            <p>© {new Date().getFullYear()} Profe Rob · Todos los derechos reservados</p>
            <p>San José, Costa Rica · presencial y virtual</p>
            <p>
              Diseño:{" "}
              <a href="https://tequioso.com/" target="_blank" rel="noopener noreferrer" className="text-[#C20768] hover:text-[#e0085a] transition-colors">
                tequioso.com
              </a>{" "}
              · Desarrollo:{" "}
              <a href="https://portfolio-genesis-delta.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#C20768] hover:text-[#e0085a] transition-colors">
                Génesis Morales
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

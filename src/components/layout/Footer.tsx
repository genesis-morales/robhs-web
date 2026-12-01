// src/components/layout/Footer.tsx
import { LogoHeader } from "@/components/icons/Assets";

export default function Footer() {
  return (
    <footer className="relative flex min-h-[280px] items-center overflow-hidden bg-[#1B1518] md:min-h-[300px]">
      <img
        src="/assets/rings.svg"
        alt=""
        className="pointer-events-none absolute top-[50%] left-[61%] w-[400px] max-w-none select-none md:-top-[24%] md:left-[68%] md:w-[660px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1264px] px-5 py-12 md:px-8">
        <div className="max-w-[225px] space-y-4 md:max-w-none md:space-y-6">
          <LogoHeader className="h-12 w-auto md:h-16" />
          <div className="space-y-1 text-xs text-[#F3ECE4]/70 md:text-sm">
            <p>© {new Date().getFullYear()} Profe Rob · Todos los derechos reservados</p>
            <p>San José, Costa Rica · presencial y virtual</p>
            <p>
              Diseño:{" "}
              <a href="https://tequioso.com/" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-[#F3ECE4]">
                tequioso.com
              </a>{" "}
              · Desarrollo:{" "}
              <a href="https://portfolio-genesis-delta.vercel.app/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F3ECE4]">
                Génesis Morales
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

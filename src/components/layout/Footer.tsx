export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/5 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
        <span>© {new Date().getFullYear()} Roberto Herrera — Todos los derechos reservados</span>
        <span>
          Creado por{" "}
          <a
            href="https://portfolio-genesis-delta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
          >
            Génesis Morales
          </a>
        </span>
      </div>
    </footer>
  );
}
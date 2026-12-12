import { ArrowUpRight, Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router";

const PAPER_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`;

export function Footer() {
  return (
    <footer className="relative bg-primary text-primary-foreground border-t-2 border-[#b89246]/55">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: PAPER_GRAIN_SVG }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 pb-10">
        {/* Top Editorial Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-primary-foreground/15">
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif tracking-wide text-primary-foreground">
              MARDÓ
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#e2c68b]">
              Repostería con acento · Villahermosa
            </p>
          </div>

          <a
            href="https://wa.me/message/T6HH3Y6V4TSUA1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-3 self-start md:self-auto border border-[#e2c68b]/50 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground hover:bg-[#e2c68b] hover:text-[#2c2420] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2c68b] transition-colors duration-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Haz tu pedido por WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-primary-foreground/15">
          {/* Story & Socials */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#e2c68b] font-medium mb-4">
              Nuestra Casa
            </h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-sm mb-6">
              Pasteles, postres y bocadillos artesanales elaborados cada día con
              técnica francesa e ingredientes seleccionados para tus momentos más
              dulces.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/mardo_reposteria/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de MARDÓ"
                className="inline-flex min-h-10 min-w-10 items-center justify-center border border-primary-foreground/20 text-primary-foreground/85 hover:border-[#e2c68b] hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/casasucrereposteria"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de MARDÓ"
                className="inline-flex min-h-10 min-w-10 items-center justify-center border border-primary-foreground/20 text-primary-foreground/85 hover:border-[#e2c68b] hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/message/T6HH3Y6V4TSUA1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de MARDÓ"
                className="inline-flex min-h-10 min-w-10 items-center justify-center border border-primary-foreground/20 text-primary-foreground/85 hover:border-[#e2c68b] hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navegación del pie de página" className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#e2c68b] font-medium mb-4">
              Navegación
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/85 hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-primary-foreground/85 hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
                >
                  Menú
                </Link>
              </li>
              <li>
                <Link
                  to="/location"
                  className="text-primary-foreground/85 hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
                >
                  Ubicaciones
                </Link>
              </li>
            </ul>
          </nav>

          {/* Locations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#e2c68b] font-medium mb-4">
              Sucursales
            </h3>
            <ul className="space-y-4 text-sm text-primary-foreground/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#e2c68b]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-primary-foreground">Plaza Vía 2</span>
                  <span className="text-primary-foreground/75">
                    Av. Vía 2 114-2, local #4, Villahermosa, Tab.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#e2c68b]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-primary-foreground">Plaza Montecarlo</span>
                  <span className="text-primary-foreground/75">
                    C. Ceiba local 7B, Villahermosa, Tab.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#e2c68b] font-medium mb-4">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/85">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#e2c68b]" aria-hidden="true" />
                <a
                  href="tel:+529932786227"
                  className="hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
                >
                  993 278 6227
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#e2c68b]" aria-hidden="true" />
                <a
                  href="tel:+529936693508"
                  className="hover:text-[#e2c68b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2c68b] transition-colors"
                >
                  993 669 3508
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/65">
          <p>
            &copy; {new Date().getFullYear()} MARDÓ — Repostería con acento. Todos
            los derechos reservados.
          </p>
          <p>Villahermosa, Tabasco</p>
        </div>
      </div>
    </footer>
  );
}

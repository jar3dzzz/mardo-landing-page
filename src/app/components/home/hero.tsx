import { motion, useReducedMotion } from "motion/react";

const PAPER_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Inicio"
      className="relative min-h-[100dvh] w-full bg-[#f4ede1] text-[#2c2420] overflow-x-clip flex items-center pt-28 pb-16 lg:py-20"
    >
      {/* Right-side deep Christmas pine editorial color-block panel (starts below navbar for clear contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 lg:top-24 lg:bottom-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[32%] bg-[#1b3b2b] border-t-2 border-[#6b1d24] lg:border-l lg:border-l-[#d4b06a]/45 overflow-hidden"
      >
        {/* Thin antique-gold inner trim beneath the cranberry top edge */}
        <div className="absolute inset-x-0 top-1 h-px bg-[#d4b06a]/45" />
        {/* Minimalist gold-foil pine sprig line art (top-right on desktop) */}
        <svg
          className="hidden lg:block absolute top-8 right-8 w-36 h-36 text-[#e2c68b]/35"
          viewBox="0 0 140 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        >
          {/* Main stem */}
          <path d="M128 14 C100 32, 74 58, 36 108" />
          {/* Pine needles */}
          <path d="M112 24 L104 8 M112 24 L128 32" />
          <path d="M96 38 L84 22 M96 38 L114 48" />
          <path d="M80 54 L66 40 M80 54 L98 64" />
          <path d="M64 72 L48 60 M64 72 L82 82" />
          <path d="M50 90 L34 80 M50 90 L66 100" />
          {/* Subtle winter berries */}
          <circle cx="90" cy="48" r="2.2" fill="#9e333c" stroke="none" />
          <circle cx="96" cy="53" r="2" fill="#9e333c" stroke="none" />
          <circle cx="85" cy="54" r="1.8" fill="#e2c68b" stroke="none" />
        </svg>

        {/* Subtle gold-foil starlight flecks (static, delicate) */}
        <svg
          className="hidden lg:block absolute bottom-12 right-12 w-24 h-24 text-[#e2c68b]/45"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          <path d="M72 16 L73.5 22.5 L80 24 L73.5 25.5 L72 32 L70.5 25.5 L64 24 L70.5 22.5 Z" />
          <path d="M36 62 L37 66 L41 67 L37 68 L36 72 L35 68 L31 67 L35 66 Z" opacity="0.7" />
          <circle cx="56" cy="44" r="1.3" opacity="0.6" />
          <circle cx="82" cy="68" r="1.1" opacity="0.5" />
        </svg>

        {/* Quiet vertical holiday note along the right edge */}
        <span className="hidden xl:block absolute bottom-10 right-6 text-[10px] tracking-[0.28em] uppercase text-[#e2c68b]/55 [writing-mode:vertical-rl]">
          Navidad · MARDÓ
        </span>
      </div>

      {/* Subtle organic paper texture across the full hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: PAPER_GRAIN_SVG }}
      />

      {/* Off-center Christmas line-art accents in the open parchment space */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 left-[52%] -translate-x-1/2 w-32 h-32 text-[#b89246]/30"
        viewBox="0 0 160 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M80 18 L80 142 M18 80 L142 80" />
        <path d="M36 36 L124 124 M124 36 L36 124" opacity="0.7" />
        <path d="M80 34 L72 26 M80 34 L88 26" />
        <path d="M80 126 L72 134 M80 126 L88 134" />
        <path d="M34 80 L26 72 M34 80 L26 88" />
        <path d="M126 80 L134 72 M126 80 L134 88" />
        <path d="M48 48 L46 37 M48 48 L37 46" opacity="0.7" />
        <path d="M112 112 L114 123 M112 112 L123 114" opacity="0.7" />
        <path d="M112 48 L123 46 M112 48 L114 37" opacity="0.7" />
        <path d="M48 112 L37 114 M48 112 L46 123" opacity="0.7" />
        <circle cx="80" cy="80" r="3" fill="#6b1d24" fillOpacity="0.4" stroke="none" />
      </svg>

      {/* Secondary smaller snowflake (lower off-center) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-14 left-[43%] w-20 h-20 text-[#1b3b2b]/20"
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M60 14 L60 106 M14 60 L106 60" />
        <path d="M28 28 L92 92 M92 28 L28 92" opacity="0.7" />
        <path d="M60 28 L53 21 M60 28 L67 21" />
        <path d="M60 92 L53 99 M60 92 L67 99" />
        <path d="M28 60 L21 53 M28 60 L21 67" />
        <path d="M92 60 L99 53 M92 60 L99 67" />
        <circle cx="60" cy="60" r="2.2" fill="#b89246" fillOpacity="0.55" stroke="none" />
      </svg>

      {/* Delicate holly sprig & star flecks (upper-mid & lower-mid off-center) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-[58%] left-[54%] w-16 h-16 text-[#1b3b2b]/25"
        viewBox="0 0 80 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M36 42 C24 38, 16 28, 14 18 C24 20, 34 26, 38 38" />
        <path d="M40 42 C52 36, 60 26, 66 20 C62 32, 54 42, 42 46" />
        <circle cx="38" cy="44" r="2.6" fill="#6b1d24" fillOpacity="0.5" stroke="none" />
        <circle cx="43" cy="48" r="2.2" fill="#6b1d24" fillOpacity="0.5" stroke="none" />
        <circle cx="34" cy="49" r="2" fill="#b89246" fillOpacity="0.6" stroke="none" />
      </svg>

      {/* Subtle antique-gold 4-point star flecks in the upper-left & mid-right parchment */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-28 left-[36%] w-14 h-14 text-[#b89246]/40"
        viewBox="0 0 60 60"
        fill="currentColor"
      >
        <path d="M22 10 L23.5 16.5 L30 18 L23.5 19.5 L22 26 L20.5 19.5 L14 18 L20.5 16.5 Z" />
        <circle cx="44" cy="36" r="1.4" opacity="0.7" />
        <circle cx="14" cy="42" r="1.1" opacity="0.55" />
      </svg>

      {/* Quiet botanical pine & berry line-art sprig in bottom-left */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-6 left-8 w-32 h-32 text-[#1b3b2b]/20"
        viewBox="0 0 130 130"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M12 118 C36 96, 62 74, 96 34" />
        <path d="M26 104 L14 92 M26 104 L42 110" />
        <path d="M42 88 L30 74 M42 88 L58 94" />
        <path d="M58 72 L46 58 M58 72 L74 78" />
        <path d="M74 54 L62 42 M74 54 L90 60" />
        <circle cx="48" cy="80" r="2.2" fill="#6b1d24" fillOpacity="0.45" stroke="none" />
        <circle cx="53" cy="84" r="1.9" fill="#6b1d24" fillOpacity="0.45" stroke="none" />
        <circle cx="44" cy="85" r="1.7" fill="#b89246" fillOpacity="0.55" stroke="none" />
      </svg>

      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.24em] uppercase text-[#6b1d24]"
            >
              <span aria-hidden="true" className="text-[#b89246] text-[10px]">✦</span>
              <span>Felices Fiestas</span>
              <span aria-hidden="true" className="text-[#b89246] text-[10px]">✦</span>
            </motion.p>

            {/* Prominent MARDO Logo */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
              className="mb-6"
            >
              <img
                src="/logo/logo.png"
                alt="MARDÓ"
                className="h-28 sm:h-32 md:h-40 w-auto object-contain"
              />
            </motion.div>

            {/* Editorial Serif Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: "easeOut" }}
              className="font-serif font-normal text-[#2c2420] tracking-[-0.02em] leading-[1.08] mb-5 [text-wrap:balance]"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(2.25rem, 1.4rem + 2.2vw, 3.6rem)",
              }}
            >
              Repostería{" "}
              <em className="italic text-[#6b1d24] font-normal">artesanal</em>{" "}
              para tu mesa de Navidad.
            </motion.h1>

            {/* Concise Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
              className="text-base sm:text-lg text-[#4a3d35] leading-[1.65] max-w-[42ch] mb-9 [text-wrap:pretty]"
            >
              Pasteles, postres y bocadillos hechos a mano cada mañana para
              acompañar tus momentos más dulces.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <a
                href="/menu"
                className="inline-flex min-h-12 items-center px-9 py-3.5 bg-[#6b1d24] text-[#faf7f2] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#1b3b2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b1d24] transition-colors duration-300"
              >
                Ver el menú
              </a>

              <a
                href="https://wa.me/message/T6HH3Y6V4TSUA1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm text-[#1b3b2b] border-b border-[#1b3b2b]/45 pb-0.5 hover:border-[#6b1d24] hover:text-[#6b1d24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b3b2b] transition-colors duration-300"
              >
                <span>Pedidos por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Portrait Photo Straddling Parchment & Evergreen Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6 flex justify-center lg:justify-end lg:pr-10"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[2/3] bg-[#ece4d8] shadow-[0_24px_48px_-20px_rgba(27,59,43,0.45)]">
              <img
                src="/Hero-special.jpeg"
                alt="Mesa de pasteles artesanales MARDÓ con decoración clásica"
                width={848}
                height={1280}
                className="block h-full w-full object-cover object-center"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

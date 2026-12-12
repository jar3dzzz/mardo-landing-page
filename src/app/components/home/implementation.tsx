import { useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { useInView } from "@/app/hooks/use-in-view";
import { Heart, Award, Users, School } from "lucide-react";
import { ImageWithFallback } from "@/app/components/shared/figma/ImageWithFallback";

const FEATURES = [
  {
    number: "01",
    icon: Heart,
    title: "Hecho con amor",
    description:
      "Nuestros artesanos dan forma y decoran cada creación con atención meticulosa al detalle.",
  },
  {
    number: "02",
    icon: Award,
    title: "Recetas de excelencia",
    description:
      "Nuestras recetas se perfeccionan constantemente para ofrecer sabores únicos e inolvidables.",
  },
  {
    number: "03",
    icon: Users,
    title: "Enfoque en la comunidad",
    description:
      "Apoyamos a proveedores locales y participamos activamente en eventos de nuestra comunidad.",
  },
  {
    number: "04",
    icon: School,
    title: "Apoyo en la formación de profesionales",
    description:
      "Aceptamos alumnos de diferentes universidades para realizar sus prácticas profesionales y desarrollarse en el ámbito académico y laboral.",
  },
];

export function Implementation() {
  const { ref, isInView } = useInView();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const total = FEATURES.length;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  return (
    <section
      ref={ref}
      className="py-28 md:py-40 px-6 lg:px-12 bg-secondary/30 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="text-accent uppercase tracking-[0.2em] text-xs font-medium block mb-6">
            Nuestra Filosofía
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-primary mb-8 tracking-tight">
            Cómo llevamos nuestra misión a la vida
          </h2>
          <div className="w-16 h-px bg-[#c8a45d]/50 mx-auto mb-10" />
          <p className="text-foreground/80 font-normal text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Nuestro compromiso va más allá de las palabras. Así es como
            implementamos nuestros valores cada día.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image (smaller, centered) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-sm lg:max-w-md mx-auto relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-xl border border-[#c8a45d]/25 shadow-lg">
              <ImageWithFallback
                src="/chef.jpg"
                mobileSrc="/chef.webp"
                alt="Repostera trabajando"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Interactive Stacked Card Deck */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Card Stack Container */}
            <div
              role="region"
              aria-roledescription="carrusel de tarjetas"
              aria-label="Pilares de nuestra filosofía"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  goNext();
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  goPrev();
                }
              }}
              className="relative w-full max-w-lg h-[280px] sm:h-[270px] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e3a2b] rounded-2xl"
            >
              {FEATURES.map((feature, index) => {
                const offset = (index - activeIndex + total) % total;
                const isFront = offset === 0;
                const Icon = feature.icon;

                // Visual stacking offsets for cards behind the active one
                const translateY = offset * 14;
                const translateX = offset * 6;
                const scale = 1 - offset * 0.045;
                const rotate = offset === 0 ? 0 : offset % 2 === 1 ? 1.4 : -1.2;
                const zIndex = total - offset;
                const opacity = Math.max(1 - offset * 0.14, 0.55);

                return (
                  <motion.article
                    key={feature.title}
                    aria-hidden={!isFront}
                    style={{
                      zIndex,
                      originX: 0.5,
                      originY: 0.5,
                      touchAction: "pan-y",
                    }}
                    animate={{
                      y: translateY,
                      x: translateX,
                      scale,
                      rotate: prefersReducedMotion ? 0 : rotate,
                      opacity,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : { type: "spring", stiffness: 260, damping: 24 }
                    }
                    drag={isFront && !prefersReducedMotion ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.35}
                    onDragEnd={isFront ? handleDragEnd : undefined}
                    onClick={() => {
                      if (isFront) {
                        goNext();
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    className={`absolute inset-0 rounded-2xl border bg-card p-7 sm:p-9 flex flex-col justify-center transition-colors duration-300 ${
                      isFront
                        ? "cursor-grab active:cursor-grabbing border-[#c8a45d]/45 shadow-[0_20px_40px_-15px_rgba(44,36,32,0.16),0_6px_16px_-4px_rgba(200,164,93,0.2)]"
                        : "cursor-pointer border-[#c8a45d]/25 shadow-[0_10px_24px_-12px_rgba(44,36,32,0.12)] hover:border-[#c8a45d]/50"
                    }`}
                  >
                    <div>
                      <div className="mb-5">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#c8a45d]/30 bg-[#1e3a2b]/[0.06] text-[#1e3a2b]">
                          <Icon className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-serif text-primary mb-3 tracking-wide">
                        {feature.title}
                      </h3>
                      <p className="text-foreground/80 font-normal text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

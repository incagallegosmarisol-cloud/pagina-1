import { motion } from "motion/react";

const images = [
  { url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop", title: "Machu Picchu" },
  { url: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=2070&auto=format&fit=crop", title: "Sacsayhuamán" },
  { url: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?q=80&w=2070&auto=format&fit=crop", title: "Valle Sagrado" },
  { url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1974&auto=format&fit=crop", title: "Cusco Tradicional" },
  { url: "https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?q=80&w=2070&auto=format&fit=crop", title: "Piedra de los 12 Ángulos" },
  { url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2018&auto=format&fit=crop", title: "Paisajes Andinos" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 px-6 bg-inca-stone">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-display text-inca-red tracking-[0.2em] uppercase text-xs mb-4 block"
          >
            Ventana al Pasado
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl text-zinc-900"
          >
            Nuestra <span className="text-inca-gold">Galería</span>
          </motion.h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden cursor-pointer"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-inca-red/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="font-display text-white text-sm tracking-widest border border-white/50 px-4 py-2">
                  {img.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

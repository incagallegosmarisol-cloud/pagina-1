import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax effect simulation */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509216242873-7786f446f465?q=80&w=2070&auto=format&fit=crop"
          alt="Machu Picchu"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0E8] via-transparent to-black/20" />
      </div>

      {/* Decorative Inca Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="font-display text-inca-gold tracking-[0.3em] uppercase text-sm mb-4 block">
            Bienvenidos a la tierra de los Incas
          </span>
          <h1 className="text-5xl md:text-8xl text-white mb-6 leading-tight drop-shadow-2xl">
            INCA WORLD <span className="text-inca-gold">TRAVELS</span>
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
            "Descubre el legado eterno de una civilización sagrada a través de experiencias arqueológicas inolvidables."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#servicios" className="btn-gold text-lg">
              Reserva tu aventura
            </a>
            <a href="#nosotros" className="px-8 py-3 border border-white text-white font-display text-sm tracking-widest hover:bg-white hover:text-inca-red transition-all duration-300">
              Conócenos
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}

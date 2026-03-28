import { motion } from "motion/react";

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-6 bg-inca-stone overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 border-[12px] border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop"
                alt="Cusco Street"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-4 border-l-4 border-inca-gold z-0" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-4 border-r-4 border-inca-red z-0" />
            <div className="absolute top-1/2 -right-12 w-24 h-24 bg-inca-gold/10 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-display text-inca-red tracking-widest uppercase text-xs mb-4 block">
              Nuestra Esencia
            </span>
            <h2 className="text-4xl md:text-5xl mb-8 text-zinc-900">
              Guardianes de la <br />
              <span className="text-inca-gold">Historia Andina</span>
            </h2>
            <div className="space-y-6 text-zinc-700 leading-relaxed text-lg">
              <p>
                En <strong className="text-inca-red font-display">Inca World Travels</strong>, no solo organizamos tours; somos narradores de un pasado glorioso. Ubicados en el corazón del Cusco, nuestra misión es conectar al mundo con la sabiduría y majestuosidad de la cultura Inca.
              </p>
              <p>
                Con años de experiencia recorriendo los caminos sagrados, ofrecemos una perspectiva auténtica y respetuosa de cada sitio arqueológico. Valoramos la sostenibilidad, el apoyo a las comunidades locales y la excelencia en el servicio.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="font-display text-inca-gold text-2xl mb-2">10+</h4>
                  <p className="text-sm uppercase tracking-tighter text-zinc-500">Años de Experiencia</p>
                </div>
                <div>
                  <h4 className="font-display text-inca-gold text-2xl mb-2">5k+</h4>
                  <p className="text-sm uppercase tracking-tighter text-zinc-500">Viajeros Felices</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { ShieldCheck, Award, Wallet, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Guías Expertos",
    desc: "Profesionales bilingües con pasión por la historia y arqueología cusqueña.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad Total",
    desc: "Protocolos rigurosos y seguros de viaje para tu tranquilidad absoluta.",
  },
  {
    icon: Wallet,
    title: "Precios Justos",
    desc: "Tarifas competitivas sin cargos ocultos, maximizando tu inversión cultural.",
  },
  {
    icon: HeartHandshake,
    title: "Atención Local",
    desc: "Soporte 24/7 desde nuestra oficina en Cusco para cualquier eventualidad.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-inca-red text-white relative overflow-hidden">
      {/* Decorative Inca Pattern */}
      <div className="absolute top-0 left-0 w-full h-2 bg-inca-gold opacity-50" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-inca-gold opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-display text-inca-gold tracking-[0.2em] uppercase text-xs mb-4 block"
            >
              Excelencia en el Servicio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl mb-8"
            >
              ¿Por qué elegir <br />
              <span className="text-inca-gold">Inca World Travels?</span>
            </motion.h2>
            <p className="text-white/80 text-lg mb-12 font-serif italic">
              "Nuestra herencia es nuestra mayor fortaleza. Nos esforzamos por ofrecer no solo un viaje, sino una conexión espiritual con el Cusco."
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  <reason.icon className="text-inca-gold mb-4" size={32} />
                  <h4 className="font-display text-lg mb-2">{reason.title}</h4>
                  <p className="text-sm text-white/60 leading-relaxed">{reason.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            className="hidden lg:block relative"
          >
            <img
              src="https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?q=80&w=2070&auto=format&fit=crop"
              alt="Inca Stone Work"
              className="rounded-none shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -inset-4 border border-inca-gold/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

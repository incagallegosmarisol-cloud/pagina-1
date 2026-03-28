import { motion } from "motion/react";
import { MapPin, Clock, Users, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Tour a Machu Picchu",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop",
    desc: "La joya del imperio. Una experiencia mística en la ciudadela sagrada sobre las nubes.",
    duration: "Full Day",
    group: "Max 10",
    price: "Desde $150",
  },
  {
    title: "Tour a Sacsayhuamán",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=2070&auto=format&fit=crop",
    desc: "Admira la ingeniería colosal de los muros megalíticos que protegían la capital imperial.",
    duration: "4 Horas",
    group: "Max 15",
    price: "Desde $45",
  },
  {
    title: "Tour al Valle Sagrado",
    image: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?q=80&w=2070&auto=format&fit=crop",
    desc: "Recorre Pisac, Ollantaytambo y Chinchero en un viaje por la fertilidad andina.",
    duration: "Full Day",
    group: "Max 12",
    price: "Desde $85",
  },
  {
    title: "Transporte Turístico",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2018&auto=format&fit=crop",
    desc: "Unidades modernas y seguras para traslados privados y compartidos en todo el Cusco.",
    duration: "24/7",
    group: "Privado",
    price: "Consultar",
  },
  {
    title: "Guías Especializados",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1974&auto=format&fit=crop",
    desc: "Expertos bilingües en arqueología e historia para una inmersión cultural profunda.",
    duration: "Por Tour",
    group: "Personalizado",
    price: "Incluido",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-display text-inca-red tracking-[0.2em] uppercase text-xs mb-4 block"
          >
            Nuestras Experiencias
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl text-zinc-900"
          >
            Aventuras <span className="text-inca-gold">Arqueológicas</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="inca-card group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="font-display text-inca-gold text-lg">{service.price}</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl mb-4 text-zinc-900 group-hover:text-inca-red transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-600 mb-6 line-clamp-2 italic">
                  "{service.desc}"
                </p>
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-zinc-400 border-t border-zinc-100 pt-6">
                  <div className="flex items-center gap-1">
                    <Clock size={14} className="text-inca-gold" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} className="text-inca-gold" />
                    <span>{service.group}</span>
                  </div>
                </div>
                <motion.a
                  href="https://wa.me/51993865247"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center gap-2 text-inca-red font-display text-xs tracking-widest uppercase group-hover:gap-4 transition-all"
                >
                  Reservar Ahora <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

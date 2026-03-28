import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-display text-inca-red tracking-[0.2em] uppercase text-xs mb-4 block">
              Hablemos de tu viaje
            </span>
            <h2 className="text-4xl md:text-5xl mb-8 text-zinc-900">
              Contáctanos <span className="text-inca-gold">Hoy</span>
            </h2>
            <p className="text-zinc-600 mb-12 text-lg italic font-serif">
              "Estamos listos para diseñar la experiencia perfecta para ti. Escríbenos y un especialista se pondrá en contacto pronto."
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-inca-gold/10 flex items-center justify-center text-inca-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-widest uppercase mb-1">Ubicación</h4>
                  <p className="text-zinc-500">Av. Sol, Cusco, Perú</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-inca-gold/10 flex items-center justify-center text-inca-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-widest uppercase mb-1">WhatsApp</h4>
                  <a href="https://wa.me/51993865247" className="text-zinc-500 hover:text-inca-red transition-colors">
                    +51 993 865 247
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-inca-gold/10 flex items-center justify-center text-inca-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-widest uppercase mb-1">Email</h4>
                  <p className="text-zinc-500">reservas@incatravels.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 border border-inca-gold/20 bg-inca-stone/50">
              <h4 className="font-display text-xs tracking-widest uppercase mb-4 text-inca-red">Métodos de Pago</h4>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-10 bg-zinc-100 flex items-center justify-center rounded text-[10px] font-bold text-zinc-400 border border-zinc-200 uppercase">
                    Efectivo
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Yape_logo.png/640px-Yape_logo.png" 
                    alt="Yape" 
                    className="h-10 object-contain grayscale hover:grayscale-0 transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-inca-stone p-8 md:p-12 shadow-xl border border-inca-gold/10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-display text-[10px] tracking-widest uppercase text-zinc-500">Nombre</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-inca-gold outline-none transition-colors font-serif"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-display text-[10px] tracking-widest uppercase text-zinc-500">Email</label>
                  <input
                    type="email"
                    className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-inca-gold outline-none transition-colors font-serif"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-display text-[10px] tracking-widest uppercase text-zinc-500">Servicio de Interés</label>
                <select className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-inca-gold outline-none transition-colors font-serif appearance-none">
                  <option>Machu Picchu</option>
                  <option>Sacsayhuamán</option>
                  <option>Valle Sagrado</option>
                  <option>Transporte</option>
                  <option>Otros</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-display text-[10px] tracking-widest uppercase text-zinc-500">Mensaje</label>
                <textarea
                  rows={4}
                  className="w-full bg-white border border-zinc-200 px-4 py-3 focus:border-inca-gold outline-none transition-colors font-serif"
                  placeholder="¿Cómo podemos ayudarte?"
                ></textarea>
              </div>
              <button type="submit" className="btn-gold w-full flex items-center justify-center gap-3">
                Enviar Mensaje <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

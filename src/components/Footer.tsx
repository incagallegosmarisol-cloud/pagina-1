import { motion } from "motion/react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-20 px-6 border-t border-inca-gold/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-inca-gold flex items-center justify-center rotate-45">
                <span className="text-white font-display text-sm -rotate-45">IT</span>
              </div>
              <span className="font-display text-xl tracking-tighter">INCA WORLD TRAVELS</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-serif italic">
              "Llevamos la magia del imperio Inca a cada viajero, con respeto, pasión y excelencia."
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-inca-gold hover:border-inca-gold transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-[0.2em] uppercase text-inca-gold mb-8">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#galeria" className="hover:text-white transition-colors">Galería</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-[0.2em] uppercase text-inca-gold mb-8">Tours Populares</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Machu Picchu Full Day</a></li>
              <li><a href="#" className="hover:text-white transition-colors">City Tour Cusco</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Valle Sagrado VIP</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Montaña de Colores</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Laguna Humantay</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-[0.2em] uppercase text-inca-gold mb-8">Newsletter</h4>
            <p className="text-sm text-white/50 mb-6 font-serif italic">Suscríbete para recibir ofertas y noticias del Cusco.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu email"
                className="bg-white/5 border border-white/10 px-4 py-2 text-sm outline-none focus:border-inca-gold w-full"
              />
              <button className="bg-inca-gold px-4 py-2 hover:bg-inca-red transition-colors">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/30">
          <p>© 2026 Inca World Travels. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

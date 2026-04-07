import { motion } from 'motion/react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { LOGO_URL } from '../constants';

export default function About() {
  return (
    <section id="nosotros" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&q=80&w=400"
                  alt="Cultivo"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1594145075486-907106721064?auto=format&fit=crop&q=80&w=400"
                  alt="Cosecha"
                  className="rounded-2xl shadow-lg w-full h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1592394933393-967a2705075c?auto=format&fit=crop&q=80&w=400"
                  alt="Frutos"
                  className="rounded-2xl shadow-lg w-full h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400"
                  alt="Empaque"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-leaf/5 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-6 mb-8">
              <img
                src={LOGO_URL}
                alt="Logo"
                className="h-24 w-24 object-cover rounded-full shadow-lg border-2 border-slate-100"
                referrerPolicy="no-referrer"
              />
              <div>
                <h2 className="text-leaf font-bold tracking-wider uppercase text-sm mb-1">Nuestra Historia</h2>
                <h3 className="text-4xl font-bold leading-tight">
                  Blueberries de Oriente
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-500 mb-8">
              <MapPin size={20} className="text-blueberry" />
              <span className="font-medium">La Unión, Antioquia – Colombia</span>
            </div>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Cultivamos arándanos con altos estándares de calidad para llevar salud y sabor a todo Colombia. Nuestra ubicación privilegiada en el Oriente Antioqueño nos permite producir frutos con un dulzor y firmeza excepcionales.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Cultivo 100% natural y sostenible",
                "Calidad Premium garantizada",
                "Producción local con impacto social",
                "Distribución nacional refrigerada"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-leaf" size={20} />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-slate-100 pt-10">
              <div>
                <p className="text-3xl font-bold text-blueberry">100%</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Natural</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blueberry">+5</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Años Exp.</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blueberry">24h</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Entrega</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

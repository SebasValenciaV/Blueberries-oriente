import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE, LOGO_URL, PACKAGING_URL } from '../constants';

export default function Hero() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 opacity-20 hidden lg:block"
        >
          <img src={LOGO_URL} alt="Blueberry" className="w-24 h-24 object-contain" referrerPolicy="no-referrer" />
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 opacity-20 hidden lg:block"
        >
          <img src={LOGO_URL} alt="Blueberry" className="w-32 h-32 object-contain" referrerPolicy="no-referrer" />
        </motion.div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blueberry/5 rounded-l-full blur-3xl -z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl"
        >
          <div className="flex flex-col mb-8">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-block w-fit px-4 py-1.5 bg-leaf/10 text-leaf-dark text-sm font-bold rounded-full"
            >
              100% Natural • Directo de Antioquia
            </motion.span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Arándanos <span className="text-gradient">Premium</span> Cultivados en Antioquia
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Directo del cultivo a tu mesa. Frescura, sabor y salud en cada fruto. Descubre el poder de los mejores arándanos de Colombia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#tienda" className="btn-primary flex items-center justify-center gap-2">
              Comprar ahora <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

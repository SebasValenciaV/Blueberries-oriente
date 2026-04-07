import { motion } from 'motion/react';
import { MessageCircle, HelpCircle, Users, TrendingUp } from 'lucide-react';
import { WHATSAPP_NUMBER, LOGO_URL } from '../constants';

export default function Advice() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola, me gustaría recibir asesoría personalizada sobre sus arándanos.`;

  return (
    <section id="contacto" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-slate-900 to-blueberry p-12 md:p-20 rounded-[4rem] text-white relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
              >
                Asesoría <span className="text-leaf">Personalizada</span> para tu Compra
              </motion.h2>
              <p className="text-blue-100 text-lg mb-10 leading-relaxed">
                ¿Tienes dudas sobre el consumo, pedidos especiales o distribución? Nuestro equipo de expertos está listo para ayudarte a elegir la mejor opción para ti o tu negocio.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <HelpCircle size={20} className="text-leaf" />
                  </div>
                  <span className="font-medium">Dudas de Consumo</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <Users size={20} className="text-leaf" />
                  </div>
                  <span className="font-medium">Ventas al por Mayor</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <TrendingUp size={20} className="text-leaf" />
                  </div>
                  <span className="font-medium">Oportunidades de Negocio</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <MessageCircle size={20} className="text-leaf" />
                  </div>
                  <span className="font-medium">Atención Personalizada</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden lg:block"
            >
              <div className="relative">
                <img
                  src={LOGO_URL}
                  alt="Blueberries de Oriente"
                  className="w-full h-auto max-w-md mx-auto drop-shadow-[0_0_50px_rgba(16,185,129,0.3)]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-leaf/20 rounded-full blur-[100px]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

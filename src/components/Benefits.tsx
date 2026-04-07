import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { BENEFITS, LOGO_URL } from '../constants';

export default function Benefits() {
  return (
    <section id="beneficios" className="section-padding bg-slate-50 relative overflow-hidden">
      {/* Background Logo Watermark */}
      <img
        src={LOGO_URL}
        alt=""
        className="absolute -right-20 -top-20 h-96 w-96 object-contain opacity-[0.03] pointer-events-none"
      />
      
      <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-6"
        >
          <img
            src={LOGO_URL}
            alt="Logo"
            className="h-20 w-20 object-contain drop-shadow-md"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-leaf font-bold tracking-wider uppercase text-sm mb-4"
        >
          Superalimento
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Beneficios que Transforman tu Salud
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 max-w-2xl mx-auto"
        >
          Los arándanos no solo son deliciosos, son una de las frutas más saludables del planeta. Incorporarlos a tu dieta diaria es invertir en tu bienestar a largo plazo.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BENEFITS.map((benefit, index) => {
          const IconComponent = (Icons as any)[benefit.icon];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-blueberry/5 rounded-2xl flex items-center justify-center text-blueberry mb-6 group-hover:bg-blueberry group-hover:text-white transition-colors">
                {IconComponent && <IconComponent size={28} />}
              </div>
              <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
              <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

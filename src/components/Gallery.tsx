import { motion } from 'motion/react';
import { GALLERY } from '../constants';

export default function Gallery() {
  return (
    <section id="cultivo" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-leaf font-bold tracking-wider uppercase text-sm mb-4">Nuestro Proceso</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Del Campo a tu Mesa</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Capturamos la esencia de nuestro cultivo en La Unión, Antioquia. Un proceso artesanal y cuidadoso en cada etapa.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-3xl"
            >
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blueberry/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-medium text-lg">{item.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

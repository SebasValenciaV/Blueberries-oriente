import { motion } from 'motion/react';
import { Truck, ShieldCheck, Clock } from 'lucide-react';

export default function Shipping() {
  return (
    <section className="section-padding bg-blueberry text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-leaf/10 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-leaf font-bold tracking-wider uppercase text-sm mb-4">Logística Premium</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Envíos a Todo Colombia</h3>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Despachamos directamente desde La Unión, Antioquia, utilizando transporte refrigerado para asegurar que los arándanos lleguen con la misma firmeza y frescura con la que fueron cosechados.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Truck className="text-leaf" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Transporte Refrigerado</h4>
                  <p className="text-blue-200">Mantenemos la cadena de frío desde el cultivo hasta tu puerta.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-leaf" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Garantía de Frescura</h4>
                  <p className="text-blue-200">Si el producto no llega en óptimas condiciones, te lo reponemos.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-leaf" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Despacho Rápido</h4>
                  <p className="text-blue-200">Entregas en 24-48 horas en las principales ciudades del país.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-[3rem] border border-white/20">
              <img
                src="https://picsum.photos/seed/delivery/800/600"
                alt="Logística de envío"
                className="rounded-[2.5rem] w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Info */}
            <div className="absolute -bottom-6 -right-6 bg-leaf p-6 rounded-2xl shadow-xl">
              <p className="text-white font-bold text-lg">Cobertura Nacional</p>
              <p className="text-leaf-dark text-sm font-medium">Más de 20 ciudades</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

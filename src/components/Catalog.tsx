import { motion } from 'motion/react';
import { ShoppingCart, MessageCircle, Star } from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER, LOGO_URL } from '../constants';

export default function Catalog() {
  const handleWhatsAppOrder = (productName: string) => {
    const message = `Hola, me interesa comprar la presentación de ${productName} de Blueberries de Oriente.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="tienda" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative Logo Background */}
      <div className="absolute -left-20 bottom-0 opacity-[0.02] pointer-events-none">
        <img src={LOGO_URL} alt="" className="w-96 h-96 object-contain" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <img src={LOGO_URL} alt="Logo" className="h-12 w-12 object-contain" referrerPolicy="no-referrer" />
              <h2 className="text-leaf font-bold tracking-wider uppercase text-sm">Nuestra Tienda</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Presentaciones Disponibles</h3>
            <p className="text-slate-600">
              Elige el tamaño que mejor se adapte a tus necesidades. Todos nuestros productos son empacados el mismo día del envío para garantizar máxima frescura.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
            <Star className="text-yellow-400 fill-yellow-400" size={18} />
            <span className="font-bold text-slate-700">4.9/5</span>
            <span className="text-slate-400 text-sm">basado en 200+ reseñas</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-50 p-12">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                    Premium
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-2xl font-bold text-slate-900">{product.name}</h4>
                  <p className="text-2xl font-bold text-blueberry">${product.price}</p>
                </div>
                <p className="text-slate-500 mb-8 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="grid grid-cols-1 gap-3">
                  <button className="btn-primary py-3 px-4 text-sm flex items-center justify-center gap-2 w-full">
                    <ShoppingCart size={16} /> Comprar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass p-10 rounded-[3rem] text-center"
        >
          <h4 className="text-2xl font-bold mb-4">¿Buscas compras al por mayor?</h4>
          <p className="text-slate-600 mb-0 max-w-xl mx-auto">
            Ofrecemos precios especiales para distribuidores, restaurantes y tiendas de alimentos saludables.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

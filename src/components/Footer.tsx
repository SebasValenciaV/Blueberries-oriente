import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { LOGO_URL } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <img
              src={LOGO_URL}
              alt="Logo"
              className="h-12 w-12 object-contain brightness-0 invert"
              referrerPolicy="no-referrer"
            />
            <span className="text-white font-bold text-xl">Blueberries de Oriente</span>
          </div>
          <p className="text-sm leading-relaxed">
            Llevando la frescura y el sabor de los mejores arándanos de Antioquia a cada rincón de Colombia. Calidad premium garantizada.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/blueberriesoriente?igsh=aTJkaXhyYWdkMG91" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blueberry hover:text-white transition-all"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Enlaces Rápidos</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#inicio" className="hover:text-leaf transition-colors">Inicio</a></li>
            <li><a href="#nosotros" className="hover:text-leaf transition-colors">Sobre Nosotros</a></li>
            <li><a href="#beneficios" className="hover:text-leaf transition-colors">Beneficios</a></li>
            <li><a href="#tienda" className="hover:text-leaf transition-colors">Tienda Online</a></li>
            <li><a href="#cultivo" className="hover:text-leaf transition-colors">Nuestro Cultivo</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contacto</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-leaf shrink-0" />
              <span>La Unión, Antioquia<br />Colombia</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-leaf shrink-0" />
              <span>+57 310 408 9909</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-leaf shrink-0" />
              <span>info@blueberriesoriente.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© {currentYear} Blueberries de Oriente. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300">Política de Privacidad</a>
          <a href="#" className="hover:text-slate-300">Términos y Condiciones</a>
        </div>
      </div>
    </footer>
  );
}

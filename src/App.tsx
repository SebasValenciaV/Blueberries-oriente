import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Benefits from './components/Benefits';
import Catalog from './components/Catalog';
import Advice from './components/Advice';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Benefits />
        <Catalog />
        <Advice />
      </main>
      <Footer />
    </div>
  );
}

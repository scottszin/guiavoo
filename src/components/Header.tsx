import { Plane, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2 text-gol-orange hover:opacity-90 transition-opacity">
            <Plane size={32} strokeWidth={2.5} className="transform -rotate-45" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Informações sobre voos GOL</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#visao-geral" className="bg-gol-orange text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-md">Visão geral</a>
            <a href="#vantagens" className="text-gray-600 hover:text-gol-orange font-medium transition-colors">Serviços</a>
            <a href="#faq" className="text-gray-600 hover:text-gol-orange font-medium transition-colors">FAQ</a>
            <a href="/contact" className="text-gray-600 hover:text-gol-orange font-medium transition-colors">Contato</a>
          </nav>

          <button
            className="md:hidden text-gray-600 hover:text-gol-orange"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 shadow-lg absolute w-full">
          <a href="#destinos" className="block text-gray-600 font-medium py-2">Destinos</a>
          <a href="#ofertas" className="block text-gray-600 font-medium py-2">Ofertas</a>
          <a href="#vantagens" className="block text-gray-600 font-medium py-2">Vantagens</a>
          <a href="#faq" className="block text-gray-600 font-medium py-2">FAQ</a>
        </div>
      )}
    </header>
  );
}

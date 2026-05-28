import { Plane } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gol-dark text-white pt-20 pb-10 border-t-4 border-gol-orange">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div>
            <a href="#" className="flex items-center space-x-2 text-white hover:text-gol-orange transition-colors mb-6 inline-block">
              <Plane size={32} strokeWidth={2.5} className="transform -rotate-45 text-gol-orange inline-block align-middle mr-2" />
              <div className="inline-block align-middle">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block leading-none">Informações sobre voos GOL</span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Site informativo sobre passagens aéreas, destinos, programa Smiles, frotas e curiosidades do universo GOL Linhas Aéreas.
            </p>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Páginas Legais</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Aviso Legal
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Empresa Responsável</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <p>Joao Paulo Sabino Quintas</p>
              <p>Nome fantasia: Barbearia Don Sabino</p>
              <p>CNPJ: 07.575.651/0001-59</p>

            </div>
          </div>

          {/* Company address */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Endereço e Contato</h4>
            <div className='text-gray-400 text-sm space-y-2'>
              <p>Rua Pedro Vargas, 11a13</p>
              <p>Waldir Furtado Amorim</p>
              <p>Cachoeiro de Itapemirim - ES</p>
              <p>CEP 29.313-780</p>
              <Link to="/contact" className="inline-block mt-2 text-gol-orange hover:text-orange-400 font-semibold transition-colors">
                Falar conosco →
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500 text-xs">
            © {currentYear} Informações sobre voos GOL. Site informativo independente.
          </p>
          <p className="text-gray-500 text-xs max-w-xl">
            A GOL Linhas Aéreas é marca registrada de seu respectivo proprietário. Este site tem caráter promocional/informativo e mantém a transparência sobre sua autoria, conforme diretrizes de publicidade.
          </p>
        </div>
      </div>
    </footer>
  );
}
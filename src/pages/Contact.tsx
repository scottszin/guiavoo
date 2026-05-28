import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* Header */}
      <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center space-x-2 text-gol-orange hover:opacity-90 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-45" aria-hidden="true">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Informações sobre voos GOL</span>
              </div>
            </Link>
            <Link
              to="/"
              className="bg-gol-orange text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-md text-sm"
            >
              ← Voltar ao início
            </Link>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="pt-28 pb-24 bg-white">
        <div className="w-full max-w-[900px] mx-auto px-4 lg:px-8">
          <div className="bg-white border border-[#f26522]/12 rounded-[22px] shadow-[0_8px_32px_rgba(242,101,34,0.10),0_2px_8px_rgba(0,0,0,0.06)] p-8 lg:p-12">

            <span className="inline-block text-[#f26522] text-[11px] font-bold tracking-[0.16em] uppercase mb-4">
              CONTATO
            </span>

            <h1 className="text-[clamp(34px,5vw,56px)] font-black text-[#1a1208] leading-tight mb-4">
              Informações do responsável
            </h1>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

              <Card title="Empresa">
                <Row label="Nome" value="Joao Paulo Sabino Quintas" />
                <Row label="Nome fantasia" value="Barbearia Don Sabino" />
                <Row label="CNPJ" value="32.298.352/0001-61" />
                <Row label="Fundação" value="20/12/2018" />
              </Card>

              <Card title="Endereço">
                <Row label="Rua" value="Rua Pedro Vargas, 11a13" />
                <Row label="Bairro" value="Waldir Furtado Amorim" />
                <Row label="Cidade" value="Cachoeiro de Itapemirim - ES" />
                <Row label="CEP" value="29.313-780" />
              </Card>

              <Card title="Atividade principal informada">
                <p className="text-[#6b5d52] leading-[1.8] text-sm">
                  Cabeleireiros, manicure e pedicure – CNAE S-9602-5/01.
                </p>
              </Card>

              <Card title="Canal de contato">
                <a
                  href="mailto:universo@infog.com.br"
                  className="text-[#f26522] font-semibold hover:underline break-all text-sm"
                >
                  universo@infog.com.br
                </a>
                
              </Card>

            </div>
          </div>
        </div>
      </main>

    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#fdf8f5] border border-[#f26522]/10 rounded-2xl p-6">
      <h2 className="text-[15px] font-bold text-[#f26522] uppercase tracking-widest mb-4">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[11px] font-bold text-[#a89080] uppercase tracking-wider">{label}</span>
      <span className="text-[#1a1208] text-sm font-medium">{value}</span>
    </div>
  );
}
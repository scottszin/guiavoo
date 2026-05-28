import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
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
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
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
              DOCUMENTO LEGAL
            </span>

            <h1 className="text-[clamp(34px,5vw,56px)] font-black text-[#1a1208] leading-tight mb-4">
              Termos de Uso
            </h1>

            <p className="text-[#6b5d52] leading-[1.8] mb-8">
              Ao acessar este site, você concorda com os termos abaixo.
            </p>

            <Section title="1. Natureza do conteúdo">
              O GOL Linhas Aéreas Informações é um portal de caráter exclusivamente editorial e informativo sobre o universo da aviação comercial e conteúdos relacionados à GOL Linhas Aéreas. O site não oferece login, conta de usuário, venda de passagens, emissão de bilhetes, promessa de benefícios em voos ou qualquer tipo de serviço oficial da companhia aérea. Todas as marcas citadas pertencem aos seus respectivos proprietários e são utilizadas apenas para fins informativos e de referência.
            </Section>

            <Section title="2. Uso permitido">
              Você pode navegar e consultar o conteúdo para fins informativos e pessoais. Não é permitido usar o site para atividades ilícitas, tentativa de invasão, automação abusiva ou reprodução enganosa da identidade visual do portal.
            </Section>

            <Section title="3. Propriedade intelectual">
              Os textos originais do portal, layout próprio, favicon e identidade do projeto são protegidos. Marcas, nomes e referências relacionadas à GOL Linhas Aéreas e ao programa Smiles pertencem a seus respectivos titulares.
            </Section>

            <Section title="4. Limitação de responsabilidade">
              O conteúdo pode ser atualizado, ajustado ou removido a qualquer momento. Não garantimos disponibilidade ininterrupta, ausência total de erros ou atualização em tempo real de todo conteúdo mencionado.
            </Section>

            <Section title="5. Links externos">
              Se houver links para fontes externas, eles são oferecidos como conveniência. O portal não controla políticas, disponibilidade ou conteúdo de terceiros.
            </Section>

            <Section title="6. Alterações">
              Os termos podem ser alterados a qualquer momento para adequação legal, editorial ou técnica. A versão publicada nesta página será considerada a vigente.
            </Section>

            <Section title="7. Identificação do responsável" last>
              Responsável: Joao Paulo Sabino Quintas – nome fantasia Barbearia Don Sabino – CNPJ 32.298.352/0001-61 – sede na Rua Pedro Vargas, 11a13, Waldir Furtado Amorim, Cachoeiro de Itapemirim - ES, CEP 29.313-780.
            </Section>

          </div>
        </div>
      </main>

    </div>
  );
}

function Section({
  title,
  children,
  last = false,
}: {
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className={last ? '' : 'mb-6'}>
      <h2 className="text-[18px] font-bold text-[#1a1208] mt-7 mb-2">{title}</h2>
      <p className="text-[#6b5d52] leading-[1.8]">{children}</p>
    </div>
  );
}
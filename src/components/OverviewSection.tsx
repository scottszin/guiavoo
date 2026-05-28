export default function OverviewSection() {
  const cards = [
    {
      title: "Maior rede doméstica",
      description:
        "A GOL opera para mais de 100 destinos no Brasil, conectando capitais e cidades do interior.",
    },
    {
      title: "Programa Smiles",
      description:
        "Acumule milhas em voos e parceiros e troque por passagens, upgrades e produtos.",
    },
    {
      title: "Voos internacionais",
      description:
        "Rotas para América do Sul, América do Norte, Europa e Caribe com tarifas competitivas.",
    },
    {
      title: "Frota Boeing 737",
      description:
        "Aeronaves modernas da família Boeing 737 MAX com maior eficiência e menor consumo de combustível.",
    },
  ];

  return (
    <section id="visao-geral" className="bg-[#f5f2ef] py-20">

      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">

        {/* TOP */}
        <div className="max-w-[860px] mb-14">

          {/* Eyebrow */}
          <span className="inline-block text-[#f26522] text-[11px] font-bold tracking-[0.22em] uppercase mb-5">
            Visão Geral
          </span>

          {/* Title */}
          <h2 className="text-[clamp(34px,4vw,58px)] leading-[1.02] font-black text-[#120800] mb-6 max-w-[11ch]">
            O que faz a GOL Linhas Aéreas chamar tanta atenção
          </h2>

          {/* Description */}
          <p className="text-[#5c5b5a] text-[18px] leading-relaxed max-w-[58ch]">
            A GOL combina preços acessíveis, cobertura nacional abrangente,
            programa de fidelidade robusto e frota moderna, mantendo voos em
            centenas de rotas por todo o Brasil e para o exterior.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#f8f6f4] rounded-[26px] border border-[#e7dfd9] shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-7 min-h-[220px] relative overflow-hidden"
            >

              {/* Orange border accent */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-[#f26522]" />

              <h3 className="text-[#120800] text-[18px] font-black leading-tight mb-5">
                {card.title}
              </h3>

              <p className="text-[#5e5b59] text-[16px] leading-relaxed">
                {card.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
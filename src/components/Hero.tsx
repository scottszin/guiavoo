import backgroundImage from "../assets/img/background.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02]"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/35" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8 pt-36 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT */}
          <div className="max-w-[680px]">

            {/* Eyebrow */}
            <span className="inline-block text-[#f26522] text-[11px] font-bold tracking-[0.16em] uppercase mb-5">
              INFORMAÇÃO • VIAGEM • AVIAÇÃO COMERCIAL
            </span>

            {/* Heading */}
            <h1 className="text-[clamp(38px,4vw,72px)] font-black leading-[1.05] text-white mb-5 max-w-[14ch]">
              Informações e conteúdos sobre voos{" "}
              <span className="text-[#f26522]">
                GOL
              </span>{" "}
              em uma experiência moderna.
            </h1>

            {/* Subtitle */}
            <p className="text-sm text-[#9b9b9b] leading-relaxed max-w-[60ch]">
              Portal independente com informações sobre destinos, aeronaves,
              rotas nacionais e internacionais, programa Smiles e conteúdos
              relacionados ao universo da aviação comercial brasileira.
            </p>

          </div>

          {/* RIGHT CARD */}
          <div className="flex justify-center lg:justify-end lg:pt-16">
            <div className="w-full max-w-[520px] rounded-[32px] bg-[#efe5df] p-8 lg:p-10 shadow-2xl border border-white/10 backdrop-blur-sm">

              <span className="block text-[#f26522] text-[13px] font-bold tracking-[0.24em] uppercase mb-5">
                Guia Visual
              </span>

              <h2 className="text-[#111111] text-[clamp(30px,1vw,52px)] font-black leading-[1.0] mb-6">
                Destinos, rotas e informações em um só lugar
              </h2>

              <p className="text-[#5b5b5b] text-lg leading-relaxed">
                Conteúdo organizado para quem deseja navegar rapidamente por
                informações sobre viagens, aeronaves, rotas e referências da
                aviação comercial brasileira.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
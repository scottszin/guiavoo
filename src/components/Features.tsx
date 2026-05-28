import { Wifi, Clock, ShieldCheck, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: <Clock size={32} className="text-gol-orange" />,
    title: 'Pontualidade e cobertura nacional',
    description: 'A companhia é conhecida por sua ampla malha aérea nacional e operações focadas em pontualidade.'
  },
  {
    icon: <Wifi size={32} className="text-gol-orange" />,
    title: 'Wi-Fi e Entretenimento',
    description: 'Algumas aeronaves oferecem conectividade e entretenimento durante o voo.'
  },
  {
    icon: <ShieldCheck size={32} className="text-gol-orange" />,
    title: 'Segurança em Primeiro Lugar',
    description: 'Protocolos rigorosos de segurança e manutenção para garantir que sua viagem seja tranquila do check-in ao desembarque.'
  },
  {
    icon: <HeartHandshake size={32} className="text-gol-orange" />,
    title: 'Atendimento Premium',
    description: 'A companhia é reconhecida pela forte presença no mercado nacional e experiência voltada ao público brasileiro.'
  }
];

export default function Features() {
  return (
    <section id="vantagens" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gol-orange font-bold tracking-wider uppercase text-sm mb-2 block">Por que escolher a GOL?</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">Informações e conteúdos sobre aviação comercial</h2>
          <p className="text-gray-600 text-lg">
            Descubra os benefícios exclusivos que preparamos para tornar o seu voo ainda mais inesquecível e confortável.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gol-light p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

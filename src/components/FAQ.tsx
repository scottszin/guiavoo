import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Como faço para remarcar meu voo?',
    answer: 'Informações sobre remarcação e alteração de voos podem ser consultadas diretamente nos canais oficiais da companhia aérea.'
  },
  {
    question: 'Qual a franquia de bagagem permitida?',
    answer: 'Todos os passageiros têm direito a levar gratuitamente uma bagagem de mão de até 10kg e um item pessoal. Bagagens despachadas podem ser adquiridas no momento da compra ou posteriormente.'
  },
  {
    question: 'Como funciona o check-in online?',
    answer: 'Os procedimentos de check-in podem variar conforme o voo, aeroporto e política vigente da companhia aérea.'
  },
  {
    question: 'Posso parcelar a compra das passagens?',
    answer: 'As condições de pagamento e parcelamento podem variar conforme período promocional e categoria tarifária.'
  },
  {
    question: 'Este site é oficial da GOL?',
    answer: 'Este é um portal independente de conteúdo informativo sobre aviação e viagens.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-gol-orange font-bold tracking-wider uppercase text-sm mb-2 block">TIRE SUAS DÚVIDAS</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">Perguntas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-gol-orange shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center bg-white"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-gray-900 text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`text-gray-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-gol-orange' : ''}`} 
                  size={24} 
                />
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

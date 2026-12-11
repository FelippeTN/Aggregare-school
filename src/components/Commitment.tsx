import SectionHeader from "./SectionHeader";

const pillars = [
  { title: "Excelência Educacional", text: "Compromisso com os mais altos padrões acadêmicos" },
  { title: "Valores Cristãos", text: "Formação fundamentada em princípios sólidos" },
  { title: "Cuidado Integral", text: "Desenvolvimento completo de cada estudante" },
];

const Commitment = () => {
  return (
    <section id="compromisso" className="py-20 md:py-28 bg-dark-blue">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeader title="Nosso Compromisso" dark>
          Nossa liderança está comprometida em manter os mais altos padrões de excelência educacional, sempre
          fundamentados em valores cristãos sólidos e no desenvolvimento integral de cada estudante.
        </SectionHeader>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-white/15 pt-6">
              <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-white/70 leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Commitment;

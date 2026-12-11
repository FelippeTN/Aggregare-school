import SectionHeader from "./SectionHeader";
import couplePhoto from "@/assets/lideres/fabio e simone.jpg";

const leaders = [
  {
    heading: "Formação de Fábio Simas",
    items: [
      "Doutor em Estudos de Linguagem pela UFF",
      "MBA em Finanças pela Fundação Dom Cabral",
      "Teologia Reformada pelo SETAV",
    ],
    bio: "Especialista em educação com vasta experiência em gestão acadêmica e desenvolvimento curricular, unindo conhecimento pedagógico avançado com sólida formação teológica.",
  },
  {
    heading: "Formação e experiência de Simone Simas",
    items: [
      "Psicóloga clínica e hospitalar",
      "Especialista em TCC pela PUC/UERJ",
      "Especialista em Psicologia hospitalar pelo Hospital Albert Einstein",
      "15+ anos de experiência em saúde mental",
    ],
    bio: "Sua expertise em saúde mental e desenvolvimento humano enriquece significativamente nosso ambiente de acolhimento e cuidado integral com os estudantes e suas famílias.",
  },
];

const Leadership = () => {
  return (
    <section id="lideranca" className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <SectionHeader title="Nossa Liderança">
          Conheça os líderes dedicados que guiam nossa instituição com paixão, experiência e compromisso inabalável
          com a excelência educacional cristã e o desenvolvimento integral de nossos alunos.
        </SectionHeader>

        <div className="max-w-5xl mx-auto">
          <img
            src={couplePhoto}
            alt="Fábio e Simone Simas, liderança do Colégio Cristão Aggregare"
            loading="lazy"
            className="w-full h-80 md:h-[480px] rounded-2xl object-cover object-center"
          />
          <div className="mt-8 text-center">
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">Fábio e Simone Simas</h3>
            <p className="mt-1 text-slate-600">Liderança do Colégio Cristão Aggregare</p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16">
            {leaders.map((leader) => (
              <div key={leader.heading} className="flex flex-col">
                <h4 className="text-lg font-semibold text-foreground">{leader.heading}</h4>
                <ul className="mt-4 flex-1 space-y-2.5 text-slate-700">
                  {leader.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-6 border-t border-slate-200 text-slate-600 leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;

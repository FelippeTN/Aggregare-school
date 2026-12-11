import { BookOpen, Users, GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";

const segments = [
  {
    title: "Ensino Fundamental I",
    subtitle: "1º ao 5º ano",
    icon: BookOpen,
    age: "6 a 10 anos",
    description: "Base sólida para o desenvolvimento integral da criança",
    features: [
      "Alfabetização e fluência de leitura",
      "Desenvolvimento do raciocínio lógico",
      "Formação de valores cristãos",
      "Atividades lúdicas e pedagógicas",
      "Acompanhamento individualizado",
    ],
  },
  {
    title: "Ensino Fundamental II",
    subtitle: "6º ao 9º ano",
    icon: Users,
    age: "11 a 14 anos",
    description: "Aprofundamento do conhecimento e desenvolvimento da autonomia",
    features: [
      "Preparação para o Ensino Médio",
      "Projetos interdisciplinares",
      "Desenvolvimento científico",
      "Formação cidadã",
      "Orientação vocacional inicial",
    ],
  },
  {
    title: "Ensino Médio",
    subtitle: "1º ao 3º ano",
    icon: GraduationCap,
    age: "15 a 17 anos",
    description: "Preparação completa para vestibulares e vida universitária",
    features: [
      "Preparação para ENEM e vestibulares",
      "Orientação profissional",
      "Simulados regulares",
      "Plantões de dúvidas",
      "Apoio emocional e acadêmico",
    ],
  },
];

const results = [
  { value: "98%", label: "Taxa de Aprovação no ENEM" },
  { value: "85%", label: "Alunos em Universidades Públicas" },
  { value: "92%", label: "Satisfação das Famílias" },
];

const Segments = () => {
  return (
    <section id="segmentos" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader title="Nossos Segmentos">
          Da Educação Infantil ao Ensino Médio, oferecemos uma jornada educacional completa, respeitando cada fase
          do desenvolvimento dos nossos alunos.
        </SectionHeader>

        <div className="grid lg:grid-cols-3 gap-6">
          {segments.map(({ icon: Icon, ...segment }) => (
            <article key={segment.title} className="flex flex-col rounded-2xl border border-slate-200 p-8">
              <Icon className="text-dark-blue" size={28} strokeWidth={1.5} />
              <h3 className="mt-6 text-xl font-semibold text-foreground">{segment.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {segment.subtitle} · {segment.age}
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">{segment.description}</p>
              <ul className="mt-6 pt-6 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                {segment.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-blue" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-20 md:mt-24 max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">
            Resultados que Comprovam nossa Excelência
          </h3>
          <dl className="mt-10 grid sm:grid-cols-3 gap-10">
            {results.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2">
                <dt className="text-slate-600">{stat.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight text-dark-blue">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Segments;

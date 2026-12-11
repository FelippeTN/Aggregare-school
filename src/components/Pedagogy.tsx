import { Check } from "lucide-react";
import { PedagogyCarousel, PartnershipsGrid } from "./Carousel";
import SectionHeader from "./SectionHeader";

import financialIcon from "@/assets/icons/financialIcon.png";
import simuladoIcon from "@/assets/icons/simuladoIcon.png";
import dnaIcon from "@/assets/icons/DnaIcon.jpg";

const methodology = ["Ensino Personalizado", "Tecnologia Integrada", "Valores Cristãos", "Resultados Mensuráveis"];

const projects = [
  {
    title: "Educação Financeira",
    subtitle: "Desde os Anos Iniciais",
    iconSrc: financialIcon,
    description:
      "Desenvolvemos consciência financeira desde cedo, preparando nossos alunos para uma vida adulta responsável e próspera.",
    benefits: [
      "Noções de poupança e investimento",
      "Consumo consciente e responsável",
      "Matemática aplicada ao cotidiano",
      "Planejamento e organização pessoal",
    ],
    highlight: "Pioneiros na região",
  },
  {
    title: "DNA Aggregare",
    subtitle: "Metodologia Própria",
    iconSrc: dnaIcon,
    description:
      "Nossa metodologia exclusiva integra tradição cristã com inovação pedagógica, formando alunos preparados para os desafios do século XXI.",
    benefits: [
      "Aprendizagem baseada em projetos",
      "Desenvolvimento socioemocional",
      "Integração tecnológica consciente",
      "Formação de liderança cristã",
    ],
    highlight: "Exclusivo Aggregare",
  },
  {
    title: "Simulados Regulares",
    subtitle: "Preparação Contínua",
    iconSrc: simuladoIcon,
    description:
      "Sistema de avaliações que prepara nossos alunos para os principais vestibulares e ENEM, com acompanhamento individualizado.",
    benefits: [
      "Simulados semanais e mensais",
      "Análise de desempenho detalhada",
      "Ranking e metas personalizadas",
      "Preparação psicológica para provas",
    ],
    highlight: "Resultados comprovados",
  },
];

const Pedagogy = () => {
  return (
    <section id="proposta" className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <SectionHeader title="Proposta Pedagógica">
          Nossa abordagem única combina metodologias comprovadas com projetos inovadores, preparando alunos para o
          sucesso acadêmico e pessoal com base em valores cristãos sólidos e excelência acadêmica.
        </SectionHeader>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-prose">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">Metodologia Inovadora</h3>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Nosso método pedagógico integra as melhores práticas educacionais internacionais com valores cristãos
              fundamentais, criando um ambiente de aprendizagem único e eficaz que prepara nossos alunos para os
              desafios do século XXI.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4">
              {methodology.map((item) => (
                <li key={item} className="flex items-center gap-2 text-slate-700">
                  <Check className="text-dark-blue shrink-0" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <PedagogyCarousel />
        </div>

        <div className="mt-20 md:mt-24 grid lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article key={project.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8">
              <div className="flex items-center justify-between gap-4">
                <img
                  src={project.iconSrc}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 min-w-0 max-w-12 shrink-0 rounded-full object-cover"
                />
                <span className="whitespace-nowrap rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {project.highlight}
                </span>
              </div>
              <h4 className="mt-6 text-xl font-semibold text-foreground">{project.title}</h4>
              <p className="mt-1 text-sm text-slate-500">{project.subtitle}</p>
              <p className="mt-4 text-slate-600 leading-relaxed">{project.description}</p>
              <ul className="mt-6 pt-6 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                {project.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-blue" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-20 md:mt-24">
          <h3 className="text-center text-2xl font-semibold tracking-tight text-foreground">Nossos Parceiros</h3>
          <div className="mt-10">
            <PartnershipsGrid />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pedagogy;

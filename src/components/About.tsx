import { AboutCarousel } from "./Carousel";
import SectionHeader from "./SectionHeader";
import cardPhoto1 from "@/assets/teen_praying.jpg";
import cardPhoto2 from "@/assets/kid_studying5.jpg";
import cardPhoto3 from "@/assets/smiling.jpg";
import cardPhoto4 from "@/assets/festival_smiling.jpg";

const values = [
  {
    title: "Valores Cristãos",
    text: "Formação integral baseada em princípios cristãos sólidos",
    image: cardPhoto1,
    alt: "Alunos engajados em atividades que refletem valores cristãos",
  },
  {
    title: "Excelência Acadêmica",
    text: "Metodologias inovadoras para máximo aproveitamento",
    image: cardPhoto2,
    alt: "Estudantes em uma sala de aula moderna e tecnológica",
  },
  {
    title: "Comunidade Forte",
    text: "Relacionamento próximo entre escola, família e alunos",
    image: cardPhoto3,
    alt: "Interação entre pais, alunos e professores em um evento escolar",
  },
  {
    title: "Tradição & Inovação",
    text: "Equilíbrio perfeito entre valores tradicionais e métodos modernos",
    image: cardPhoto4,
    alt: "Alunos sorrindo durante um festival da escola",
  },
];

const About = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader title="Quem Somos?">
          O Colégio Cristão Aggregare é dirigido com experiência educacional, excelência e fé fundamentada.
          Somos um colégio que busca, com profissionalismo, formar cidadãos íntegros, preparando nossos alunos
          para os desafios do futuro com base em valores cristãos sólidos e excelência acadêmica.
        </SectionHeader>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-prose">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">Nossa História e Missão</h3>
            <div className="mt-6 space-y-5 text-lg text-slate-600 leading-relaxed">
              <p>
                Fundado com o propósito de unir tradição e inovação, o Colégio Cristão Aggregare se destaca por
                proporcionar uma educação integral que forma não apenas estudantes academicamente preparados, mas
                também cidadãos conscientes de seu papel na sociedade, principalmente como cristãos.
              </p>
              <p>
                Nosso diferencial está na combinação única de métodos pedagógicos eficientes com princípios cristãos
                fundamentais, criando um ambiente de aprendizado que valoriza tanto o conhecimento quanto o caráter.
              </p>
            </div>
          </div>
          <AboutCarousel />
        </div>

        <div className="mt-20 md:mt-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {values.map((value) => (
            <article key={value.title}>
              <img
                src={value.image}
                alt={value.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <h4 className="mt-5 text-lg font-semibold text-foreground">{value.title}</h4>
              <p className="mt-2 text-slate-600 leading-relaxed">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

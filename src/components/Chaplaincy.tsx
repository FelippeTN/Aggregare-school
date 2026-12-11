import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SectionHeader from "./SectionHeader";
import AndersonImage from "@/assets/capelão/anderson.png";
import CamilaImage from "@/assets/capelão/camila.png";

const introParagraphs = [
  "O Colégio Cristão Aggregare é fundamentado em princípios cristãos que promovem valor ético, respeito ao próximo e uma visão de mundo embasada na fé reformada. Nossa capelania oferece um espaço para crescimento espiritual e pessoal, estreitando laços com a família para que cada aluno seja cuidado individualmente.",
  "Acreditamos em uma instituição que compreende o aluno integralmente. Por isso, incentivamos o crescimento intelectual, emocional e espiritual, cultivando um ambiente onde fé e conhecimento caminham juntos.",
  "Nossos capelães estão diariamente presentes no colégio, disponíveis para orar, ouvir, aconselhar e compartilhar a Palavra com amor e acolhimento, acompanhando cada estudante em sua jornada.",
];

const chaplains = [
  {
    name: "Anderson Barros",
    role: "Capelão Escolar",
    quote: "Na capelania, cada aluno é importante, cada história tem valor e cada coração encontra acolhimento.",
    initials: "AB",
    image: AndersonImage,
  },
  {
    name: "Camila Luna",
    role: "Capelã Escolar",
    quote: "A capelania é acolhimento com cuidado de Deus. Ser luz na vida dos alunos é um grande privilégio.",
    initials: "CL",
    image: CamilaImage,
  },
];

const verse = {
  reference: "Salmo 119:105",
  text: "A tua palavra é lâmpada para os meus pés e luz para o meu caminho.",
};

const Chaplaincy = () => {
  return (
    <section id="capelania" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader title="Capelania">Cuidado espiritual que ilumina cada jornada!</SectionHeader>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {introParagraphs.map((paragraph) => (
            <p key={paragraph} className="border-t border-slate-200 pt-6 text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-20 md:mt-24 text-center max-w-2xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">Nossos Capelães</h3>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Uma equipe acolhedora, pronta para escutar, aconselhar e caminhar lado a lado com nossas famílias.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {chaplains.map((chaplain) => (
            <figure key={chaplain.name} className="flex flex-col rounded-2xl border border-slate-200 p-8">
              <blockquote className="text-lg text-slate-700 leading-relaxed">“{chaplain.quote}”</blockquote>
              <figcaption className="mt-auto pt-6 flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={chaplain.image} alt={`Foto de ${chaplain.name}`} />
                  <AvatarFallback className="bg-slate-100 text-dark-blue font-semibold">{chaplain.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{chaplain.name}</div>
                  <div className="text-sm text-slate-500">{chaplain.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <figure className="mt-20 md:mt-24 max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-medium italic tracking-tight leading-snug text-foreground text-balance">
            “{verse.text}”
          </blockquote>
          <figcaption className="mt-4 text-sm font-medium text-slate-500">{verse.reference}</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Chaplaincy;

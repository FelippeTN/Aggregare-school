import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/kids_playing.jpg";
import heroImageMobile from "@/assets/kid_studying.jpg";

const WHATSAPP_ENROLL = `https://wa.me/5521972079493?text=${encodeURIComponent("Olá! Quero saber mais sobre a matrícula.")}`;

const stats = [
  { value: "1.500+", label: "Alunos Formados" },
  { value: "98%", label: "Aprovação" },
];

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-dark-blue">
      <picture>
        <source media="(min-width: 640px)" srcSet={heroImage} />
        <img src={heroImageMobile} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-dark-blue/70" />

      <motion.div
        className="relative container mx-auto px-4 pt-28 pb-24 text-center text-white"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-balance">
          Colégio Cristão <span className="text-cyan-blue">Aggregare</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-white/85 leading-relaxed text-pretty">
          Tradição e Inovação com Excelência Acadêmica a partir de princípios e valores cristãos
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button asChild size="lg" className="h-12 px-7 w-64 sm:w-auto bg-cyan-blue text-dark-blue font-semibold hover:bg-cyan-blue/90">
            <a href={WHATSAPP_ENROLL} target="_blank" rel="noopener noreferrer">
              Matrículas Abertas 2027
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 px-7 w-64 sm:w-auto bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#sobre">Conheça Nossa Escola</a>
          </Button>
        </div>

        <dl className="mt-16 flex justify-center gap-12 sm:gap-20">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-white/70">{stat.label}</dt>
              <dd className="text-3xl sm:text-4xl font-semibold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <a
        href="#sobre"
        aria-label="Ir para a próxima seção"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 text-white/60 hover:text-white transition-colors"
      >
        <ChevronDown size={24} />
      </a>
    </section>
  );
};

export default Hero;

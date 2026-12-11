import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";

const WHATSAPP_VISIT = `https://wa.me/5521972079493?text=${encodeURIComponent("Olá! Gostaria de agendar uma visita à Escola Aggregare.")}`;

const reasons = [
  { title: "Excelência Acadêmica", text: "98% de aprovação no ENEM" },
  { title: "Valores Cristãos", text: "Formação integral do caráter" },
  { title: "Metodologia Exclusiva", text: "DNA Aggregare" },
  { title: "Acompanhamento Individual", text: "Cada aluno é único" },
];

const steps = [
  { title: "Contato via WhatsApp", text: "Fale com nossa equipe" },
  { title: "Agendamento da Visita", text: "Conheça nossa estrutura" },
  { title: "Documentação", text: "Apresentação dos documentos" },
  { title: "Matrícula Confirmada", text: "Bem-vindo à família Aggregare!" },
];

const Enrollment = () => {
  return (
    <section id="matriculas" className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <SectionHeader title="Matricule-se Já!">
          Garanta já a vaga do seu filho na melhor escola da região. Fale conosco pelo WhatsApp e agende uma visita.
        </SectionHeader>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="flex flex-col rounded-2xl bg-dark-blue p-8 md:p-12 text-white">
            <p className="text-sm font-medium text-cyan-blue">Matrículas Abertas para 2027</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-balance">Faça Parte da Família Aggregare</h3>
            <p className="mt-4 text-white/75 leading-relaxed">
              Não perca a oportunidade de oferecer a melhor educação para seu filho. Vagas limitadas para todos os
              segmentos.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="h-12 px-7 bg-cyan-blue text-dark-blue font-semibold hover:bg-cyan-blue/90">
                <a href={WHATSAPP_VISIT} target="_blank" rel="noopener noreferrer">
                  Agendar Visita via WhatsApp
                </a>
              </Button>
              <p className="mt-3 text-sm text-white/60">Processo 100% gratuito · Sem compromisso</p>
            </div>

            <ul className="mt-auto pt-10 space-y-3 text-white/80">
              <li className="flex items-center gap-3 border-t border-white/15 pt-6">
                <Phone size={16} className="shrink-0 text-cyan-blue" />
                (21) 97207-9493
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-cyan-blue" />
                <span className="break-all">secretaria@colegiocristaoaggregare.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="shrink-0 mt-1 text-cyan-blue" />
                Rua Professor Miguel Couto, 479, Icaraí, Niterói - RJ.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-12">
            <h3 className="text-xl font-semibold text-foreground">Por que escolher a Aggregare?</h3>
            <dl className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="font-medium text-foreground">{reason.title}</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">{reason.text}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-12 pt-10 border-t border-slate-100 text-xl font-semibold text-foreground">
              Processo de Matrícula
            </h3>
            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-dark-blue">
                    {index + 1}
                  </span>
                  <div>
                    <div className="font-medium text-foreground">{step.title}</div>
                    <div className="text-sm text-slate-600">{step.text}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Enrollment;

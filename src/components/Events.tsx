import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, Instagram, Images } from "lucide-react";
import SectionHeader from "./SectionHeader";

import aggregareDay1 from "@/assets/Ag_day/IMG_5478.jpg";
import aggregareDay2 from "@/assets/Ag_day/IMG_7429.jpg";
import aggregareDay3 from "@/assets/Ag_day/IMG_7432.jpg";
import aggregareDay4 from "@/assets/Ag_day/IMG_7446.jpg";

import festaSolidaria1 from "@/assets/festa solidaria JPG/IMG_7674.jpg";
import festaSolidaria2 from "@/assets/festa solidaria JPG/IMG_7748.jpg";
import festaSolidaria3 from "@/assets/festa solidaria JPG/IMG_7762.jpg";
import festaSolidaria4 from "@/assets/festa solidaria JPG/IMG_7779.jpg";

import ficFeira1 from "@/assets/fic/IMG_6465.jpg";
import ficFeira2 from "@/assets/fic/IMG_6677.jpg";
import ficFeira3 from "@/assets/fic/IMG_6732.jpg";
import ficFeira4 from "@/assets/fic/IMG_6756.jpg";
import ficFeira5 from "@/assets/fic/IMG_7040.jpg";

import expoAggregare1 from "@/assets/feira literaria/IMG_8719.jpg";
import expoAggregare2 from "@/assets/feira literaria/IMG_8767.jpg";
import expoAggregare3 from "@/assets/feira literaria/IMG_8778.jpg";
import expoAggregare4 from "@/assets/feira literaria/IMG_8799.jpg";
import expoAggregare5 from "@/assets/feira literaria/IMG_8726.jpg";

const events = [
  {
    title: "Aggregare Day",
    subtitle: "Dia da Família na Escola",
    date: "Março",
    description: "Um dia especial dedicado à integração entre família, escola e comunidade.",
    images: [aggregareDay1, aggregareDay2, aggregareDay3, aggregareDay4],
    instagramUrl: "https://www.instagram.com/reel/DHrNll1RFZK/?igsh=cmVxMDl6dXhuZzRu",
  },
  {
    title: "Festa Solidária",
    subtitle: "Ação Social da Escola",
    date: "Julho",
    description: "Evento que mobiliza toda nossa comunidade escolar em ações de solidariedade.",
    images: [festaSolidaria1, festaSolidaria2, festaSolidaria3, festaSolidaria4],
    instagramUrl: "https://www.instagram.com/reel/DMGdAsUxXb7/?igsh=MXE4emU3aGVmMTM5dA==",
  },
  {
    title: "Expo Aggregare",
    subtitle: "Feira Literária e Cultural",
    date: "Setembro",
    description: "Celebração da literatura e cultura com apresentações artísticas dos alunos.",
    images: [expoAggregare1, expoAggregare2, expoAggregare3, expoAggregare4, expoAggregare5],
    instagramUrl: "https://www.instagram.com/reel/DOrP7aJjk64/?igsh=MWp2d2V2MWlhaW00",
  },
  {
    title: "FIC - Feira Científica",
    subtitle: "Feira de Iniciação Científica",
    date: "Outubro",
    description: "Mostra científica onde nossos alunos apresentam projetos de pesquisa inovadores.",
    images: [ficFeira1, ficFeira2, ficFeira3, ficFeira4, ficFeira5],
    instagramUrl: "https://www.instagram.com/colegioaggregare/",
  },
];

function ModalCarousel({ images, eventTitle }: { images: string[]; eventTitle: string }) {
  const [current, setCurrent] = useState(0);
  const go = (step: number) => setCurrent((current + step + images.length) % images.length);
  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/85 p-2 text-slate-800 hover:bg-white transition-colors";

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
      <img src={images[current]} alt={`${eventTitle}, foto ${current + 1}`} className="h-full w-full object-cover" />
      <button onClick={() => go(-1)} className={`${arrowClass} left-3`} aria-label="Foto anterior">
        <ChevronLeft size={18} />
      </button>
      <button onClick={() => go(1)} className={`${arrowClass} right-3`} aria-label="Próxima foto">
        <ChevronRight size={18} />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Ver foto ${index + 1}`}
            aria-current={index === current}
            className={`h-1.5 rounded-full transition-all ${index === current ? "w-5 bg-white" : "w-1.5 bg-white/60 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}

const Events = () => {
  return (
    <section id="eventos" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader title="Nossos Eventos">
          Durante o ano letivo, promovemos eventos especiais que enriquecem a experiência educativa e fortalecem a
          comunidade escolar.
        </SectionHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => (
            <Dialog key={event.title}>
              <DialogTrigger asChild>
                <button className="group relative block h-72 lg:h-80 w-full overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <img
                    src={event.images[0]}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 via-40% to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-sm font-medium text-white/80">{event.date}</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">{event.title}</h3>
                    <p className="mt-1 text-white/80 line-clamp-2">{event.description}</p>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                      <Images size={16} />
                      Ver galeria ({event.images.length})
                    </p>
                  </div>
                </button>
              </DialogTrigger>

              <DialogContent className="max-w-4xl w-[95vw] max-h-[95vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-xl font-semibold">{event.title}</DialogTitle>
                  <DialogDescription>
                    {event.subtitle} · {event.date}
                  </DialogDescription>
                </DialogHeader>
                <ModalCarousel images={event.images} eventTitle={event.title} />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <p className="text-sm text-slate-600">
                    Mais momentos do <strong className="font-semibold">{event.title}</strong> no @colegioaggregare
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <a href={event.instagramUrl} target="_blank" rel="noopener noreferrer">
                      <Instagram size={16} className="mr-2" />
                      Ver no Instagram
                    </a>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="mt-20 md:mt-24 max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">Calendário Anual de Eventos</h3>
          <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Nossos eventos são cuidadosamente planejados para complementar o currículo acadêmico, proporcionando
            experiências significativas que contribuem para a formação integral dos nossos alunos.
          </p>
          <ol className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {events.map((event) => (
              <li key={event.title} className="border-t-2 border-dark-blue pt-4">
                <div className="text-lg font-semibold text-foreground">{event.date}</div>
                <div className="mt-1 text-sm text-slate-600">{event.title}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Events;

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import image1 from "@/assets/kids_playing2.jpg";
import image2 from "@/assets/students2.jpg";
import image3 from "@/assets/kid_studying.jpg";
import image4 from "@/assets/kid2.jpg";

import pedagogy_image1 from "@/assets/pedagogy.jpg";
import pedagogy_image2 from "@/assets/pedagogy2.jpg";
import pedagogy_image3 from "@/assets/pedagogy3.jpg";
import pedagogy_image4 from "@/assets/pedagogy4.jpg";
import pedagogy_image5 from "@/assets/pedagogy5.jpg";

const images = [image1, image2, image3, image4];
const pedagogy_images = [pedagogy_image1, pedagogy_image2, pedagogy_image3, pedagogy_image4, pedagogy_image5];

const partnerships = [
  { name: "ACSI Brasil", description: "Association of Christian Schools International - Padrão internacional de qualidade educacional cristã", url: "https://www.acsi.org/" },
  { name: "Your Company School", description: "Parceiro estratégico em soluções educacionais", url: "https://www.instagram.com/cursoycs/" },
  { name: "Bernoulli", description: "Sistema de ensino com excelência acadêmica", url: "https://www.bernoulli.com.br/" },
  { name: "Sae Digital", description: "Plataforma educacional digital inovadora", url: "https://sae.digital/" },
  { name: "Evolucional", description: "Soluções em avaliação e desempenho educacional", url: "https://evolucional.com.br/" },
  { name: "Acesso GEO", description: "Plataforma de gestão escolar integrada", url: "https://gestaoescolaronline.com.br/" },
  { name: "Class App", description: "Comunicação prática entre escola e famílias", url: "https://www.classapp.com.br/" },
  { name: "Estuda.com", description: "Tecnologia para apoiar alunos e professores", url: "https://www.estuda.com/" },
  { name: "Programa Lidere", description: "Desenvolvimento de liderança e habilidades socioemocionais", url: "https://www.programalidere.com/" },
  { name: "Instituto Alfa e Beto", description: "Programas de alfabetização baseados em evidências", url: "https://www.alfaebeto.org.br/" },
];

function AutoplayCarousel({ images, autoplayInterval = 5000 }: { images: string[]; autoplayInterval?: number }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const stopAutoplay = React.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const startAutoplay = React.useCallback(() => {
    if (!api || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoplay();
    intervalRef.current = setInterval(() => api.scrollNext(), autoplayInterval);
  }, [api, autoplayInterval, stopAutoplay]);

  React.useEffect(() => {
    if (!api) return;
    startAutoplay();
    api.on("pointerDown", stopAutoplay);
    return stopAutoplay;
  }, [api, startAutoplay, stopAutoplay]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      className="w-full"
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
    >
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={src}>
            <img
              src={src}
              alt={`Imagem ${index + 1} do carrossel`}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-3 border-0 bg-white/85 text-slate-800 hover:bg-white" />
      <CarouselNext className="right-3 border-0 bg-white/85 text-slate-800 hover:bg-white" />
    </Carousel>
  );
}

export function AboutCarousel() {
  return <AutoplayCarousel images={images} />;
}

export function PedagogyCarousel() {
  return <AutoplayCarousel images={pedagogy_images} />;
}

export function PartnershipsGrid() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {partnerships.map((partner) => (
        <li key={partner.name}>
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-slate-300 transition-colors"
          >
            <span className="block font-semibold text-foreground">{partner.name}</span>
            <span className="mt-1 block text-sm text-slate-500 leading-relaxed">{partner.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

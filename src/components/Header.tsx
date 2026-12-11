import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.ico";

const WHATSAPP_VISIT = `https://wa.me/5521972079493?text=${encodeURIComponent("Olá! Gostaria de agendar uma visita à escola.")}`;

const groups = [
  {
    title: "Sobre",
    items: [
      { text: "Quem Somos", id: "sobre" },
      { text: "Liderança", id: "lideranca" },
      { text: "Capelania", id: "capelania" },
      { text: "Compromisso", id: "compromisso" },
    ],
  },
  {
    title: "Ensino",
    items: [
      { text: "Segmentos", id: "segmentos" },
      { text: "Proposta Pedagógica", id: "proposta" },
    ],
  },
];

const links = [
  { text: "Eventos", id: "eventos" },
  { text: "Matrículas", id: "matriculas" },
];

const linkClass =
  "px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container mx-auto px-4 flex h-16 md:h-20 items-center justify-between gap-6">
        <a href="#" className="shrink-0" aria-label="Colégio Aggregare, voltar ao início">
          <img src={logo} alt="Logo do Colégio Aggregare" className="h-10 md:h-12 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Principal">
          {groups.map((group) => (
            <DropdownMenu key={group.title} modal={false}>
              <DropdownMenuTrigger className={`${linkClass} flex items-center gap-1 data-[state=open]:text-foreground`}>
                {group.title}
                <ChevronDown size={14} className="opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {group.items.map((item) => (
                  <DropdownMenuItem key={item.id} asChild className="cursor-pointer">
                    <a href={`#${item.id}`}>{item.text}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={linkClass}>
              {link.text}
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="hidden md:inline-flex bg-dark-blue text-white hover:bg-dark-blue/90">
          <a href={WHATSAPP_VISIT} target="_blank" rel="noopener noreferrer">
            Agendar Visita
          </a>
        </Button>

        <button
          className="md:hidden -mr-2 p-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="menu-mobile"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="menu-mobile" className="md:hidden border-t border-slate-200 bg-white" aria-label="Menu">
          <div className="container mx-auto px-4 py-2 flex flex-col">
            {[...groups.flatMap((g) => g.items), ...links].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="py-3 text-base font-medium text-slate-700 hover:text-foreground border-b border-slate-100 last:border-0"
              >
                {item.text}
              </a>
            ))}
            <Button asChild className="my-4 bg-dark-blue text-white hover:bg-dark-blue/90">
              <a href={WHATSAPP_VISIT} target="_blank" rel="noopener noreferrer">
                Agendar Visita
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;

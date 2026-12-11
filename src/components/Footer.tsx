import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import logo from "../assets/logo.ico";

const quickLinks = [
  { text: "Quem Somos", id: "sobre" },
  { text: "Segmentos", id: "segmentos" },
  { text: "Proposta Pedagógica", id: "proposta" },
  { text: "Eventos", id: "eventos" },
  { text: "Matrículas 2027", id: "matriculas" },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/colegioaggregare/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/colegioaggregare", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/@colegioaggregare", icon: Youtube },
];

const headingClass = "text-sm font-semibold text-white";

const Footer = () => {
  return (
    <footer className="bg-dark-blue text-white/70">
      <div className="container mx-auto px-4 py-14 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1fr] gap-10">
          <div>
            <div className="inline-flex rounded-lg bg-white p-3">
              <img src={logo} alt="Logo do Colégio Aggregare" className="h-10 w-auto" />
            </div>
            <p className="mt-5 max-w-xs leading-relaxed">
              Há mais de 25 anos formando cidadãos íntegros através da excelência acadêmica e valores cristãos sólidos.
            </p>
          </div>

          <div>
            <h4 className={headingClass}>Links Rápidos</h4>
            <nav className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="w-fit hover:text-white transition-colors">
                  {link.text}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className={headingClass}>Contato</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span>
                  Rua Professor Miguel Couto, 123
                  <br />
                  Icaraí - Niterói, RJ · CEP 24230-240
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0" />
                (21) 97207-9493
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0" />
                <span className="break-all">secretaria@colegiocristaoaggregare.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Conecte-se</h4>
            <div className="mt-4 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-white/50 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-2 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Escola Aggregare. Todos os direitos reservados.</p>
          <p>CNPJ: 11.369.387/0001-74</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

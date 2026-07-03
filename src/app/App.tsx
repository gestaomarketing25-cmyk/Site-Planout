import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";
import svgPaths from "@/imports/Frame1/svg-d7fuo2cz0f";
import imgBg from "@/imports/Frame1/4683e53014653ff2646c0a97a33b3f2b077f1427.png";
import imgOffice from "@/imports/Frame1/2b7c5e751d7e32f4d989cb48e6fc1637b2af495e.png";
import imgLogo1 from "@/imports/Frame1/deac18b5ce38554b673e4b7b65eac3faf0ccfee9.png";
import imgLogoIgri from "@/imports/Frame1/f3874a649ca9ddf8334c1474dfc5e68336d0aa71.png";
import imgLogoHotel from "@/imports/Frame1/789fe7835f2e41b38359553966017d7bacb30252.png";
import imgLogoCarWash from "@/imports/Frame1/1c70a6608678df2fbf26111d4e250a2c9c213bc7.png";
import LogoPlanout from "@/imports/LogoPlanout/index";

const ORANGE = "#ff4200";

function PlanoutLogo({ accent = ORANGE }: { accent?: string }) {
  return (
    <svg width="194" height="52" viewBox="0 0 193.843 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={svgPaths.p29cb21c0} fill="#FEFEFE" />
      <path d={svgPaths.p2b640480} fill="#FEFEFE" />
      <path d={svgPaths.p283fdd80} fill="#FEFEFE" />
      <path d={svgPaths.p31d2c300} fill="#FEFEFE" />
      <path d={svgPaths.p1db63700} fill="#FEFEFE" />
      <path clipRule="evenodd" d={svgPaths.pc9ceb00} fill={accent} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p106ef980} fill={accent} fillRule="evenodd" />
    </svg>
  );
}

function ArrowDiag({ color = "white", size = 10 }: { color?: string; size?: number }) {
  return (
    <span className="inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 16.2926 14.7226" fill="none" width={size * 1.4} height={size * 1.4}>
        <path d={svgPaths.p5411700} fill={color} />
      </svg>
    </span>
  );
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px bg-[#ff4200]" style={{ width: 40 }} />
      <span className="text-[#ff4200] text-xs font-bold tracking-[1.4px] uppercase font-['Montserrat',sans-serif]">
        {children}
      </span>
    </div>
  );
}

function IconTrafegoPago() {
  return (
    <svg viewBox="0 0 36.5616 28.9997" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p4faee80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3ed34f0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3c113df0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3af78200} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2d405280} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1654eb80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3fba8900} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconSocialMedia() {
  return (
    <svg viewBox="0 0 37.2919 36.9992" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p3da96280} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.padbd280} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2d7cb400} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p27399970} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3fcb5b00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.pf61d600} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p331f0580} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3a5bb880} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2c3a1600} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconIdentidade() {
  return (
    <svg viewBox="0 0 36.0002 35.9043" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p27e16f80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p17a357c0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p95e4e00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p372e1ac0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p32518320} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p14d23020} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p135a650} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p306a0d00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p23dc4900} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconRadio() {
  return (
    <svg viewBox="0 0 36.0001 32" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p12bce080} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3e58ad00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2a84ea00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p22172500} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p32e2400} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconOutdoor() {
  return (
    <svg viewBox="0 0 36.0002 35.9998" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p3e423880} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconAtendimento() {
  return (
    <svg viewBox="0 0 36.0004 46.9993" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p35233c80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p268a0a80} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconSeo() {
  return (
    <svg viewBox="0 0 36.004 36.0075" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p3a232ee0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p22c7ed00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p22865200} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3f58ee80} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconIndoor() {
  return (
    <svg viewBox="0 0 36.0004 31.9976" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.pbcb8a00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3c3a7680} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconImpressos() {
  return (
    <svg viewBox="0 0 36.0015 30.9982" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p31caaf80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1deea3f0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2b32aa00} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconMapeamento() {
  return (
    <svg viewBox="0 0 86.0001 86.0324" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p2a9bea00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1a168d80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2c1155f0} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p15660c00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p20047b80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p251c9d80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1156a680} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p352dd00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p2b04ba00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p3b3b4000} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p37155600} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p1617c480} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconMira() {
  return (
    <svg viewBox="0 0 80.8819 79.0038" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p13424c00} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p19a79c80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p33286b80} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p15177a00} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconElevacao() {
  return (
    <svg viewBox="0 0 86.001 44.9995" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p109acf40} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

function IconExecucao() {
  return (
    <svg viewBox="0 0 86 85.9986" fill="none" className="w-full h-full">
      <path clipRule="evenodd" d={svgPaths.p35269480} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p29e6a270} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p204c5ef2} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.pc539400} fill={ORANGE} fillRule="evenodd" />
      <path clipRule="evenodd" d={svgPaths.p18093400} fill={ORANGE} fillRule="evenodd" />
    </svg>
  );
}

const services = [
  {
    num: "01", Icon: IconTrafegoPago, title: "Gestão de Tráfego",
    desc: "Campanhas otimizadas para gerar mais clientes, converter mais vendas e impulsionar um crescimento escalável.",
    detail: "Gerenciamos campanhas pagas no Google Ads, Meta Ads, TikTok Ads e outras plataformas com estratégia baseada em dados. Cada campanha é construída do zero com segmentação precisa, criativos testados e otimização contínua para extrair o máximo retorno do seu investimento.",
    benefits: ["Mais clientes qualificados chegando até você todos os dias", "Redução do custo por aquisição com otimização constante", "Relatórios claros mostrando exatamente onde cada real é investido", "Escala previsível: quanto mais você investe, mais resultados colhe"],
  },
  {
    num: "02", Icon: IconSocialMedia, title: "Social Media",
    desc: "Gestão de redes sociais com foco em engajamento e crescimento da sua marca.",
    detail: "Cuidamos de toda a presença da sua marca nas redes sociais — criação de conteúdo, calendário editorial, design de posts, copy persuasivo e interação com a audiência. Transformamos seguidores em fãs e fãs em clientes.",
    benefits: ["Presença profissional e consistente no Instagram, Facebook e LinkedIn", "Conteúdo que gera identificação e autoridade no seu nicho", "Engajamento real que aproxima a marca do cliente", "Crescimento orgânico da base de seguidores mês a mês"],
  },
  {
    num: "03", Icon: IconIdentidade, title: "Identidade Visual",
    desc: "Criamos e modernizamos marcas, do zero ao registro, com propósito e profissionalismo.",
    detail: "Desenvolvemos a identidade visual completa da sua marca: logo, paleta de cores, tipografia, papelaria e manual de marca. Uma identidade forte comunica profissionalismo antes mesmo de você falar uma palavra.",
    benefits: ["Marca memorável que se destaca da concorrência", "Consistência visual em todos os pontos de contato com o cliente", "Transmite credibilidade e confiança ao público", "Atrai o perfil certo de cliente para o seu negócio"],
  },
  {
    num: "04", Icon: IconRadio, title: "Serviço de Rádio",
    desc: "Publicidade em rádio e carro de som com estratégias locais e roteiros criativos para dar mais voz à sua marca.",
    detail: "Produzimos spots de rádio e jingles para carro de som com roteiros criativos, voz profissional e trilha sonora. Alcançamos o público local de forma massiva e repetitiva, fixando a sua marca na mente dos ouvintes.",
    benefits: ["Alcance massivo no público local da sua cidade", "Alta frequência de exposição que fixa a marca", "Custo-benefício excelente para negócios locais", "Roteiros persuasivos que geram ligações e visitas imediatas"],
  },
  {
    num: "05", Icon: IconOutdoor, title: "Outdoor",
    desc: "Campanhas para mídia externa com planejamento estratégico, produção e acompanhamento de veiculação.",
    detail: "Planejamos, produzimos e gerenciamos campanhas de outdoor, busdoor e painéis digitais nos pontos de maior circulação da sua região. Cuidamos de tudo: arte, impressão, instalação e relatório de veiculação.",
    benefits: ["Visibilidade 24 horas por dia nos pontos estratégicos", "Reforço da marca para quem já te conhece e descoberta para quem não conhece", "Impacto visual de grande formato que impõe presença", "Combinação perfeita com campanhas digitais para máximo resultado"],
  },
  {
    num: "06", Icon: IconAtendimento, title: "Atendimento Especializado",
    desc: "Atendimento inteligente com chatbot no primeiro contato e equipe humana para converter mais, com agilidade e integração.",
    detail: "Implementamos fluxos de atendimento inteligente com chatbot qualificador no WhatsApp e redes sociais, integrado a um CRM para que sua equipe humana nunca perca um lead quente. Respondemos rápido, qualificamos melhor e convertemos mais.",
    benefits: ["Nenhum lead sem resposta, mesmo fora do horário comercial", "Qualificação automática filtra quem está pronto para comprar", "Redução do tempo de resposta de horas para segundos", "Mais vendas com a mesma equipe graças à automação inteligente"],
  },
  {
    num: "07", Icon: IconSeo, title: "SEO",
    desc: "Colocamos sua empresa no mapa e fortalecemos sua presença digital local para gerar mais visitas, ligações e mensagens.",
    detail: "Otimizamos seu site e perfil no Google Meu Negócio para que sua empresa apareça nas primeiras posições quando o cliente está procurando o que você vende. SEO é o investimento que trabalha por você 24 horas por dia, 7 dias por semana.",
    benefits: ["Aparecer na primeira página do Google nas buscas do seu nicho", "Tráfego orgânico gratuito e constante para o seu site", "Mais ligações, mensagens e visitas vindas do Google Maps", "Autoridade digital que a concorrência levará anos para alcançar"],
  },
  {
    num: "08", Icon: IconIndoor, title: "Publicidade Indoor",
    desc: "Sua marca nas TVs de comércios estratégicos, com campanhas dinâmicas para fortalecer a presença local.",
    detail: "Exibimos os anúncios da sua marca nas telas de TV instaladas em salões de beleza, clínicas, academias, restaurantes e outros estabelecimentos de alto fluxo. O cliente vê sua marca enquanto espera, num momento de alta atenção.",
    benefits: ["Alcance em ambientes de alto tráfego e atenção elevada", "Segmentação por bairro e perfil de estabelecimento", "Reforço da marca em momentos de descanso e espera", "Diferencial competitivo com mídia que poucos exploram localmente"],
  },
  {
    num: "09", Icon: IconImpressos, title: "Impressos",
    desc: "Panfletagem estratégica e produtos personalizados para fortalecer sua marca e gerar impacto local.",
    detail: "Produzimos panfletos, folders, cartões de visita, cardápios, banners e qualquer material impresso com design profissional e impressão de alta qualidade. Desenvolvemos também estratégias de distribuição para garantir que o material chegue ao público certo.",
    benefits: ["Material físico que o cliente guarda e compartilha", "Design profissional que transmite credibilidade imediata", "Distribuição estratégica no raio certo para seu negócio", "Complemento poderoso para campanhas digitais (online + offline)"],
  },
];

function ServiceItem({ num, Icon, title, desc, detail, benefits }: typeof services[0]) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-xl overflow-hidden transition-colors cursor-pointer ${open ? "bg-[#262a31]" : "bg-[#1f2228] hover:bg-[#262a31]"}`}
      onClick={() => setOpen(o => !o)}
    >
      <div className="px-6 py-5 flex items-center gap-5">
        <span className="text-[#35383d] font-black text-3xl md:text-4xl leading-none shrink-0 w-12 text-right">
          {num}
        </span>
        <div className="bg-[#653a30] rounded-xl w-12 h-12 shrink-0 flex items-center justify-center p-2.5">
          <Icon />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-white font-bold text-lg md:text-xl leading-tight">{title}</p>
          <p className="text-[#9f9f9f] text-xs md:text-sm leading-relaxed mt-1 hidden sm:block">{desc}</p>
        </div>
        <div className={`shrink-0 w-7 h-7 rounded-full border border-[#ff4200] flex items-center justify-center transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          <svg viewBox="0 0 14 14" fill="none" width="12" height="12">
            <path d="M7 1v12M1 7h12" stroke="#ff4200" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="px-6 pb-7 grid md:grid-cols-2 gap-6 border-t border-white/5 pt-5">
          <div>
            <p className="text-[#9f9f9f] text-sm leading-relaxed">{detail}</p>
          </div>
          <div>
            <p className="text-[#ff4200] text-xs font-bold tracking-widest uppercase mb-3">Benefícios para sua empresa</p>
            <ul className="flex flex-col gap-2">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-white text-sm leading-snug">
                  <span className="text-[#ff4200] mt-0.5 shrink-0">✦</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

const methods = [
  { Icon: IconMapeamento, title: "Mapeamento", desc: "Analisamos profundamente seu negócio para identificar desafios, oportunidades e o posicionamento no mercado." },
  { Icon: IconMira, title: "Plano de Ação", desc: "Criamos uma estratégia sob medida, com metas definidas, indicadores de desempenho e um plano claro de execução." },
  { Icon: IconExecucao, title: "Execução", desc: "Colocamos cada etapa em prática com agilidade e organização, mantendo uma comunicação transparente e alinhada durante todo o processo." },
  { Icon: IconElevacao, title: "Otimização", desc: "Monitoramos os resultados de forma contínua e otimizamos as estratégias para potencializar a performance." },
];

const SHEETS_URL = "https://script.google.com/macros/s/AKfycbwMh-pae26mfNGrq92_z59rpJxJ_h2ostoEoJfP59oXNAlUFcqe1QzVd9K9LDzGxNWh/exec";

function AnimatedCounter({ target, prefix = "", suffix = "", duration = 2000 }: { target: number; prefix?: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target * 10) / 10);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return <>{prefix}{count}{suffix}</>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ nome: "", empresa: "", email: "", whatsapp: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, data: new Date().toLocaleString("pt-BR") }),
      });
    } catch (_) {}
    setLoading(false);
    setSubmitted(true);
    setForm({ nome: "", empresa: "", email: "", whatsapp: "" });
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <div className="font-['Montserrat',sans-serif] overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#ff4200] h-[72px] flex items-center px-6 md:px-12 justify-between">
        <button onClick={() => scrollTo("hero")} className="shrink-0">
          <LogoPlanout />
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-white text-sm font-medium">
          <button onClick={() => scrollTo("sobre")} className="hover:opacity-80 transition-opacity">Sobre</button>
          <button onClick={() => scrollTo("servicos")} className="hover:opacity-80 transition-opacity">Serviços</button>
          <button onClick={() => scrollTo("cases")} className="hover:opacity-80 transition-opacity">Cases</button>
          <button onClick={() => scrollTo("metodos")} className="hover:opacity-80 transition-opacity">Método</button>
        </nav>

        <a
          href="https://wa.me/5561910181033?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20marketing!"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-black text-white text-sm px-6 py-2.5 rounded-full hover:bg-[#25D366] transition-colors"
        >
          Falar com especialista
          <span className="rotate-[-33deg] inline-flex">
            <svg viewBox="0 0 16 15" fill="none" width="12" height="12">
              <path d={svgPaths.p5411700} fill="white" />
            </svg>
          </span>
        </a>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#ff4200] flex flex-col items-center justify-center gap-8 text-white text-xl font-bold pt-16">
          <button onClick={() => scrollTo("sobre")}>Sobre</button>
          <button onClick={() => scrollTo("servicos")}>Serviços</button>
          <button onClick={() => scrollTo("cases")}>Cases</button>
          <button onClick={() => scrollTo("metodos")}>Método</button>
          <button
            onClick={() => scrollTo("contato")}
            className="bg-black text-white px-8 py-3 rounded-full text-base mt-4"
          >
            Falar com especialista
          </button>
        </div>
      )}

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen bg-black flex flex-col justify-center pt-[72px]">
        {/* BG image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
          <img src={imgBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-24 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <SectionTag>agência de marketing estratégico</SectionTag>
            <h1 className="text-white text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] mb-6 font-bold">
              Conectando{" "}
              <span className="text-[#ff4200]">marcas a</span>{" "}
              resultados<span className="text-[#ff4200]">.</span>
            </h1>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Marketing comum não nos interessa.{" "}
              Impulsionamos marcas a dominar seus mercados com crescimento real.
            </p>
            <a
              href="https://wa.me/5561910181033?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20marketing!"
              target="_blank"
              rel="noopener noreferrer"
              data-text="SOLICITAR ORÇAMENTO"
              className="planout-glitch-btn inline-flex items-center gap-3 bg-[#ff4200] text-white font-bold px-8 py-4 rounded-full transition-all text-sm"
            >
              SOLICITAR ORÇAMENTO
              <span className="rotate-[-43deg] inline-flex">
                <svg viewBox="0 0 16 15" fill="none" width="10" height="10">
                  <path d={svgPaths.p5411700} fill="white" />
                </svg>
              </span>
            </a>
          </div>

          {/* Right stats */}
          <div className="flex flex-col gap-4 lg:items-end">
            <div className="text-right">
              <p className="text-[#ff4200] font-bold text-[clamp(2rem,4vw,3rem)] leading-tight">+1000</p>
              <p className="text-[#565251] text-sm font-semibold tracking-wide uppercase">projetos</p>
            </div>
            <div className="h-px bg-[#ff4200] w-full max-w-[400px] opacity-50 m-[0px] rounded-[0px]" />
            <div className="text-right">
              <p className="text-[#ff4200] font-bold text-[clamp(2rem,4vw,3rem)] leading-tight">+500mil</p>
              <p className="text-[#565251] text-sm font-semibold tracking-wide uppercase">em mídias gerenciadas</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section id="sobre" className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <SectionTag>Sobre a Planout</SectionTag>
              <h2 className="text-[#1e1e1e] font-black text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] mb-8">
                Somos especialistas em{" "}
                <span className="text-[#ff4200]">resultados</span>
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { prefix: "+", target: 1000, suffix: "", label: "Projetos entregues" },
                  { prefix: "+", target: 500, suffix: "mil", label: "Em mídias gerenciadas" },
                  { prefix: "", target: 87, suffix: "%", label: "Taxa de retenção" },
                  { prefix: "", target: 2.5, suffix: "x", label: "ROI médio" },
                ].map(({ prefix, target, suffix, label }) => (
                  <div key={label} className="bg-[#e0e0e0] border border-[#cfcccc] rounded-xl p-5">
                    <p className="text-[#ff4200] font-bold text-2xl md:text-3xl leading-tight">
                      <AnimatedCounter target={target} prefix={prefix} suffix={suffix} duration={2000} />
                    </p>
                    <p className="text-[#565251] text-xs font-bold tracking-widest uppercase mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src={imgOffice}
                  alt="Escritório Planout"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[#ff4200] font-semibold text-lg leading-snug mb-3">
                  A PlanOut nasceu com um propósito claro: marketing de verdade{" "}
                  <span className="text-[#ff4200]">não se constrói com modelos prontos.</span>
                </p>
                <p className="text-[#4b4a4a] text-sm leading-relaxed mb-3">
                  Cada negócio carrega sua própria identidade, cada mercado possui desafios específicos e cada meta exige uma estratégia personalizada. Unimos análise de dados, visão estratégica e criatividade para desenvolver ações pensadas do zero, sempre com foco em performance e crescimento consistente.
                </p>
                <p className="text-[#4b4a4a] text-sm leading-relaxed">
                  Não somos apenas uma agência que apresenta números em relatórios.{" "}
                  <strong>Somos parceiros estratégicos comprometidos com resultados concretos e crescimento real.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVIÇOS ── */}
      <section id="servicos" className="bg-[#111317] py-20 lg:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionTag>especialidades</SectionTag>
              <h2 className="text-white font-black text-[clamp(2rem,4vw,3rem)] leading-tight">
                O que <span className="text-[#ff4200]">oferecemos</span>
              </h2>
            </div>
            <p className="text-[#9f9f9f] text-sm max-w-xs md:text-right leading-relaxed">
              <span className="text-[#ff4200]">Soluções</span> integradas para cada etapa do seu{" "}
              <span className="text-[#ff4200]">crescimento</span>, da{" "}
              <span className="text-[#ff4200]">estratégia</span> à execução.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {services.map((service) => (
              <ServiceItem key={service.num} {...service} />
            ))}
          </div>

          <div className="flex flex-col items-center mt-12 gap-3">
            <p className="text-[#9f9f9f] text-sm">Precisa de algo Específico?</p>
            <a
              href="https://wa.me/5561910181033?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20marketing!"
              target="_blank"
              rel="noopener noreferrer"
              data-text="SOLICITE SEU ORÇAMENTO"
              className="planout-glitch-btn inline-flex items-center gap-3 bg-[#ff4200] text-white font-bold px-8 py-4 rounded-full transition-all text-sm"
            >
              SOLICITE SEU ORÇAMENTO
              <span className="rotate-[-45deg] inline-flex">
                <svg viewBox="0 0 16 15" fill="none" width="10" height="10">
                  <path d={svgPaths.p5411700} fill="white" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── CLIENT LOGOS ── */}
      <section id="cases" className="bg-[#f2f2f2] py-14">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <p className="text-center text-[#9f9f9f] text-sm tracking-[2.8px] uppercase font-semibold mb-10">
            Empresas que confiam na Planout
          </p>
          <div className="overflow-hidden w-full relative">
            <style>{`
              @keyframes marquee-scroll {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .marquee-track {
                display: flex;
                width: max-content;
                animation: marquee-scroll 18s linear infinite;
              }
              .marquee-track:hover { animation-play-state: paused; }
            `}</style>
            <div className="marquee-track items-center gap-16 md:gap-24">
              {[imgLogo1, imgLogoIgri, imgLogoHotel, imgLogoCarWash, imgLogo1, imgLogoIgri, imgLogoHotel, imgLogoCarWash].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Cliente"
                  className="h-10 object-contain opacity-70 hover:opacity-100 transition-opacity shrink-0 mx-8"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MÉTODOS ── */}
      <section id="metodos" className="bg-[#111317] py-20 lg:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-4">
            <h2 className="text-white font-black text-[clamp(2rem,4vw,3rem)] leading-tight mb-3">
              Nossos <span className="text-[#ff4200]">Métodos</span>
            </h2>
            <p className="text-[#9f9f9f] text-sm">
              Metodologia simples e eficiente que converte desafios em resultados concretos e mensuráveis.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mt-12">
            {methods.map(({ Icon, title, desc }) => (
              <div key={title} className="group relative rounded-2xl p-[1.5px] transition-transform duration-300 ease-out hover:scale-105 hover:z-10">
                <style>{`
                  @keyframes neon-card-spin { to { transform: rotate(360deg); } }
                `}</style>
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden"
                  style={{ padding: "1.5px" }}
                >
                  <div
                    className="absolute inset-[-100%]"
                    style={{
                      background: "conic-gradient(from 0deg, transparent 0%, transparent 60%, #ff4200 75%, #ff6a00 80%, #ff4200 85%, transparent 100%)",
                      animation: "neon-card-spin 2s linear infinite",
                      filter: "drop-shadow(0 0 4px #ff4200)",
                    }}
                  />
                </div>
                <div className="relative bg-[#1f2228] rounded-[calc(1rem-1.5px)] p-8 flex flex-col gap-5">
                  <div className="w-16 h-16">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
                    <p className="text-[#999] text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA + FORM ── */}
      <section id="contato" className="bg-[#f2f2f2] py-20 lg:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left CTA */}
            <div>
              <SectionTag>vamos começar</SectionTag>
              <h2 className="font-black text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] mb-6">
                <span className="text-[#575757]">Quer escalar</span>
                <br />
                <span className="text-[#575757]">o seu </span>
                <br />
                <span className="text-[#ff4200]">faturamento?</span>
              </h2>
              <p className="text-[#434343] text-base leading-relaxed mb-8 max-w-md">
                É hora de sair do marketing comum e começar a gerar resultados concretos de verdade.
              </p>
              <>
                <style>{`
                  @keyframes planout-glitch {
                    0%   { clip-path: inset(0 0 95% 0);   transform: translate(-3px, 0); }
                    10%  { clip-path: inset(30% 0 50% 0); transform: translate(3px, 0); }
                    20%  { clip-path: inset(60% 0 20% 0); transform: translate(-2px, 1px); }
                    30%  { clip-path: inset(10% 0 80% 0); transform: translate(2px, -1px); }
                    40%  { clip-path: inset(80% 0 5% 0);  transform: translate(-3px, 0); }
                    50%  { clip-path: inset(45% 0 45% 0); transform: translate(3px, 1px); }
                    60%  { clip-path: inset(0 0 0 0);     transform: translate(0, 0); }
                    70%  { clip-path: inset(20% 0 70% 0); transform: translate(-1px, 2px); }
                    80%  { clip-path: inset(70% 0 10% 0); transform: translate(2px, -2px); }
                    90%  { clip-path: inset(5% 0 90% 0);  transform: translate(-2px, 0); }
                    100% { clip-path: inset(0 0 95% 0);   transform: translate(0, 0); }
                  }
                  .planout-glitch-btn { position: relative; overflow: hidden; }
                  .planout-glitch-btn::before,
                  .planout-glitch-btn::after {
                    content: attr(data-text);
                    position: absolute;
                    inset: 0;
                    display: flex;
                    align-items: center;
                    padding-left: 2rem;
                    gap: 0.75rem;
                    font: inherit;
                    font-weight: bold;
                    border-radius: 9999px;
                    pointer-events: none;
                    opacity: 0;
                    color: white;
                  }
                  .planout-glitch-btn::before { background: #ff5500; }
                  .planout-glitch-btn::after  { background: #cc2200; }
                  .planout-glitch-btn:hover::before {
                    opacity: 1;
                    animation: planout-glitch 0.4s steps(2, end) infinite;
                  }
                  .planout-glitch-btn:hover::after {
                    opacity: 1;
                    animation: planout-glitch 0.4s steps(2, end) infinite;
                    animation-delay: 0.18s;
                  }
                  .planout-glitch-btn:hover {
                    box-shadow: 0 0 10px #ff4200, 0 0 30px #ff420044;
                  }
                `}</style>
                <a
                  href="https://wa.me/5561910181033?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20marketing!"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-text="FALE COM A PLANOUT"
                  className="planout-glitch-btn inline-flex items-center gap-3 bg-[#ff4200] text-white font-bold px-8 py-4 rounded-full transition-all"
                >
                  FALE COM A PLANOUT
                  <span className="rotate-[-45deg] inline-flex">
                    <svg viewBox="0 0 21 18" fill="none" width="14" height="14">
                      <path d={svgPaths.p34149d80} fill="white" />
                    </svg>
                  </span>
                </a>
              </>
            </div>

            {/* Right Form */}
            <div className="bg-[#d9d9d9] rounded-3xl p-8 md:p-10">
              <h3 className="text-[#575757] font-bold text-xl mb-1">Fale com a gente!</h3>
              <p className="text-[#575757] text-xs mb-6">
                Preencha o formulário e receba uma análise de performance gratuita.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#ff4200] flex items-center justify-center text-white text-2xl font-bold">✓</div>
                  <p className="text-[#575757] font-bold text-lg text-center">Mensagem enviada!</p>
                  <p className="text-[#575757] text-sm text-center">Nossa equipe entrará em contato em breve.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="text-[#575757] text-xs font-bold block mb-1">Nome*</label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome completo"
                      value={form.nome}
                      onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
                      className="w-full bg-[#929292] rounded-full px-5 py-2.5 text-white placeholder-[#bfbfbf] text-sm outline-none border-none focus:ring-2 focus:ring-[#ff4200]"
                    />
                  </div>
                  <div>
                    <label className="text-[#575757] text-xs font-bold block mb-1">Empresa*</label>
                    <input
                      type="text"
                      required
                      placeholder="Nome da sua empresa"
                      value={form.empresa}
                      onChange={e => setForm(f => ({ ...f, empresa: e.target.value }))}
                      className="w-full bg-[#929292] rounded-full px-5 py-2.5 text-white placeholder-[#bfbfbf] text-sm outline-none border-none focus:ring-2 focus:ring-[#ff4200]"
                    />
                  </div>
                  <div>
                    <label className="text-[#575757] text-xs font-bold block mb-1">E-mail*</label>
                    <input
                      type="email"
                      required
                      placeholder="seu@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full bg-[#929292] rounded-full px-5 py-2.5 text-white placeholder-[#bfbfbf] text-sm outline-none border-none focus:ring-2 focus:ring-[#ff4200]"
                    />
                  </div>
                  <div>
                    <label className="text-[#575757] text-xs font-bold block mb-1">Whatsapp*</label>
                    <input
                      type="tel"
                      required
                      placeholder="(11)99999-9999"
                      value={form.whatsapp}
                      onChange={e => setForm(f => ({ ...f, whatsapp: e.target.value }))}
                      className="w-full bg-[#929292] rounded-full px-5 py-2.5 text-white placeholder-[#bfbfbf] text-sm outline-none border-none focus:ring-2 focus:ring-[#ff4200]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#ff4200] text-white font-bold py-3 rounded-full hover:brightness-110 transition-all text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-visible"
                    onClick={e => {
                      if (loading) return;
                      const btn = e.currentTarget;
                      const pulse = document.createElement("span");
                      pulse.style.cssText = `position:absolute;inset:-2px;border-radius:9999px;border:3px solid #ff4200;animation:btn-pulse-ring 0.7s ease-out forwards;pointer-events:none;z-index:10`;
                      btn.appendChild(pulse);
                      pulse.addEventListener("animationend", () => pulse.remove());
                    }}
                  >
                    <style>{`@keyframes btn-pulse-ring{0%{transform:scale(1);opacity:1}100%{transform:scale(1.18);opacity:0}}`}</style>
                    {loading ? "ENVIANDO..." : "GOSTARIA DE RECEBER UMA ANÁLISE"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#111317] pt-16 pb-0">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 pb-12">
            {/* Logo + tagline */}
            <div className="flex flex-col gap-4">
              <PlanoutLogo />
              <p className="text-sm leading-relaxed">
                <span className="text-[#b3b3b3]">conectando </span>
                <span className="text-[#ff4200]">marcas </span>
                <span className="text-[#b3b3b3]">a resultados</span>
                <span className="text-[#ff4200]">.</span>
              </p>
              <div className="flex gap-3 mt-2">
                <a href="https://instagram.com/agenciaplanout" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ff4200] transition-colors">
                  <Instagram size={22} />
                </a>
              </div>
            </div>

            {/* Contacts */}
            <div>
              <p className="text-[#ff4200] font-semibold text-base mb-4">CONTATOS</p>
              <div className="flex flex-col gap-2 text-white text-sm">
                <a href="https://wa.me/5561910181033?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20marketing!" target="_blank" rel="noopener noreferrer" className="hover:text-[#575757] transition-colors"><span className="text-xs text-[#888]">61.</span>91018-1033</a>
                <p>Contato.agenciaplanout@gmail.com</p>
                <p className="text-[#b3b3b3] text-xs mt-1">QA 04 MC Lote 09 Sala 03 - Setor Norte</p>
              </div>
            </div>

            {/* Back to top */}
            <div className="flex flex-col gap-4 lg:items-end">
              <button
                onClick={() => scrollTo("hero")}
                className="inline-flex items-center gap-3 bg-[#ff4200] text-white font-bold px-7 py-4 rounded-full hover:brightness-110 transition-all text-sm"
              >
                VOLTAR AO TOPO
                <span className="-rotate-90 inline-flex">
                  <svg viewBox="0 0 21 18" fill="none" width="14" height="14">
                    <path d={svgPaths.p34149d80} fill="white" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="bg-[#212121] py-3">
          <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-center">
            <p className="text-[#b3b3b3] text-xs text-center font-light">
              © 2026 Planout. Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

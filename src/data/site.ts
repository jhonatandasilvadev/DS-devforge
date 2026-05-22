import {
  Blocks,
  CloudUpload,
  LayoutPanelTop,
  MessageCircleMore,
  MonitorSmartphone,
  PanelsTopLeft,
  RefreshCcw,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Project = {
  name: string;
  link: string;
  image: string;
  description: string;
  tags: string[];
};

export const company = {
  name: "DS Devforge",
  owner: "Jhonatan da Silva",
  city: "Joinville - SC",
  email: "jhonatandasilva.dev@gmail.com",
  whatsapp: "+55 47 99782-6388",
  whatsappUrl:
    "https://wa.me/5547997826388?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20DS%20Devforge.",
  cnpj: "64.457.536/0001-13",
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const services: Service[] = [
  {
    title: "Catálogos digitais",
    description: "Vitrines de produtos rápidas, claras e prontas para conversas no WhatsApp.",
    icon: ShoppingBag,
  },
  {
    title: "Sites institucionais",
    description: "Presença profissional para apresentar marca, serviços e diferenciais.",
    icon: MonitorSmartphone,
  },
  {
    title: "Landing pages",
    description: "Páginas focadas em oferta, credibilidade e captação de novos contatos.",
    icon: LayoutPanelTop,
  },
  {
    title: "Sistemas personalizados",
    description: "Fluxos web sob medida para tirar processos importantes da improvisação.",
    icon: Blocks,
  },
  {
    title: "Painéis administrativos",
    description: "Interfaces objetivas para gerenciar conteúdo e operação com autonomia.",
    icon: PanelsTopLeft,
  },
  {
    title: "Integração WhatsApp",
    description: "Caminhos diretos para atendimento, orçamento e vendas no canal certo.",
    icon: MessageCircleMore,
  },
  {
    title: "Hospedagem e deploy",
    description: "Publicação bem configurada para colocar o projeto no ar com confiança.",
    icon: CloudUpload,
  },
  {
    title: "Manutenção mensal",
    description: "Acompanhamento técnico para evoluir, ajustar e manter tudo atual.",
    icon: RefreshCcw,
  },
];

export const projects: Project[] = [
  {
    name: "Neni Motos",
    link: "https://neni-motos.vercel.app/",
    image: "/projects/neni-motos.webp",
    description:
      "Catálogo online premium para loja de motos com painel administrativo, upload múltiplo de imagens, integração com WhatsApp e deploy na Vercel.",
    tags: ["React", "Chakra UI", "Supabase", "Vercel"],
  },
  {
    name: "Catálogo Marioli",
    link: "https://catalogo-marioli.vercel.app/",
    image: "/projects/catalogo-marioli.webp",
    description:
      "Catálogo online para brechó infantil e colecionáveis com gerenciamento de produtos, painel administrativo e integração via WhatsApp.",
    tags: ["Next.js", "Supabase", "Vercel"],
  },
];

export const processSteps = [
  "Planejamento",
  "Protótipo",
  "Desenvolvimento",
  "Publicação",
  "Suporte",
];

export const pricingPlans = [
  "Site institucional",
  "Catálogo digital",
  "Sistema personalizado",
];

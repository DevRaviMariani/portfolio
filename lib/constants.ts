export const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "Atuação", href: "#atuacao" },
  { label: "Projetos", href: "/projetos/" },
  { label: "Pesquisa", href: "/pesquisa/" },
  { label: "Stack", href: "#stack" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
] as const;

export const socialLinks = {
  github: "https://github.com/DevRaviMariani",
  linkedin: "https://www.linkedin.com/in/ravi-mariani-75146231b/",
  instagram: "https://www.instagram.com/devravimariani/",
  email: "mailto:ravibrandao22@gmail.com",
  whatsapp: "https://wa.me/5571993416664",
  portfolio: "https://devravimariani.vercel.app/",
} as const;

export const expertise = [
  {
    number: "01",
    title: "Desenvolvimento Web",
    description:
      "Desenvolvimento e evolução de aplicações e interfaces web, considerando responsividade, usabilidade, integração e manutenção.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
    className: "lg:col-span-7",
  },
  {
    number: "02",
    title: "Sistemas & Backend",
    description:
      "Construção e manutenção de funcionalidades, regras de negócio, bancos de dados, APIs e integrações entre sistemas.",
    technologies: ["PHP", "Laravel", "Python", "Django", "MySQL", "REST APIs"],
    className: "lg:col-span-5",
  },
  {
    number: "03",
    title: "Automação, IA & Educação",
    description:
      "Experimentos em automação com Python, visão computacional e engenharia de software com apoio de IA, além de estudos sobre LLMs e inteligência artificial aplicada à educação (AIED).",
    technologies: ["Python", "Visão computacional", "Automação", "LLMs", "AIED"],
    className: "lg:col-span-12",
  },
] as const;

export const stack = [
  { category: "Frontend", technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
  { category: "Backend", technologies: ["PHP", "Laravel", "Python", "Django", "Java"] },
  { category: "Dados", technologies: ["MySQL", "PostgreSQL"] },
  { category: "Web", technologies: ["WordPress", "APIs"] },
  { category: "IA & Educação", technologies: ["Visão computacional", "Automação", "LLMs", "Engenharia de prompts", "AIED"] },
  { category: "DevOps & ferramentas", technologies: ["Git", "GitHub", "GitLab", "Docker", "OKD", "S3", "Figma"] },
] as const;

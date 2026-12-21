import { ArrowUpRight, Code2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { socialLinks } from "@/lib/constants";

type Project = {
  name: string;
  context: string;
  description: string;
  technologies: string[];
  href?: string;
  linkLabel?: string;
  repository?: string;
};

const projects: Project[] = [
  {
    name: "SAD SMART — Sistema de Avaliação de Desempenho",
    context: "SEMIT · Sistema institucional",
    description: "Desenvolvimento e evolução de um sistema de avaliação com autenticação, perfis de acesso, regras de negócio, registros de atividades e gestão de etapas. A solução original utiliza PHP, WordPress e MySQL; o trabalho de engenharia de software incluiu migração para Python/Django com auxílio de IA. O código e os dados institucionais não são públicos.",
    technologies: ["PHP", "WordPress", "MySQL", "Python", "Django"],
  },
  {
    name: "Terreiros — Portal institucional",
    context: "SEMIT · Desenvolvimento web",
    description: "Desenvolvimento e publicação de portal institucional em Laravel, com interface responsiva em HTML, CSS, Bootstrap e JavaScript e integração com WordPress.",
    technologies: ["Laravel", "PHP", "WordPress", "Bootstrap", "JavaScript"],
    href: "https://terreiros.salvador.ba.gov.br",
    linkLabel: "Acessar portal",
  },
  {
    name: "Chess Bot",
    context: "Projeto pessoal · Automação",
    description: "Experimento de automação Android que integra captura de tela, reconhecimento das peças por visão computacional, representação FEN, análise de posições com Stockfish e execução de jogadas com ADB.",
    technologies: ["Python", "OpenCV", "Python-Chess", "ADB", "Stockfish"],
    repository: "chess_bot_duolingo",
  },
  {
    name: "Plugin de horários de coleta",
    context: "SEMIT · LIMPURB",
    description: "Desenvolvimento de plugin em PHP para WordPress que reúne consulta de horários de coleta e formulário para recebimento de informações.",
    technologies: ["PHP", "WordPress", "Formulários"],
  },
  {
    name: "Consulta Pública",
    context: "SEMIT · FMLF",
    description: "Solução de consulta pública integrada ao site institucional, com templates próprios, conteúdo administrável e categorias para interação do público.",
    technologies: ["PHP", "WordPress", "HTML", "CSS"],
  },
  {
    name: "CIPA — Sistema de apoio eleitoral",
    context: "SEMIT · Sistema institucional",
    description: "Participação no desenvolvimento de aplicação web de apoio à organização do processo eleitoral interno, incluindo gestão de participantes e acompanhamento das etapas. Sem divulgação de código ou dados internos.",
    technologies: ["Desenvolvimento web", "Regras de negócio"],
  },
  {
    name: "Portfólio profissional",
    context: "Projeto pessoal · Plataforma web",
    description: "Site responsivo e acessível, com componentização, suporte a temas claro e escuro, SEO e páginas dedicadas a projetos e produção acadêmica.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repository: "portfolio",
    href: socialLinks.portfolio,
    linkLabel: "Acessar site",
  },
];

const institutionalSites = [
  { name: "Conecta Salvador", url: "https://conecta.salvador.ba.gov.br" },
  { name: "Mobilidade no Carnaval", url: "https://mobilidadenocarnaval.salvador.ba.gov.br" },
  { name: "Maio Amarelo", url: "https://maioamarelo.salvador.ba.gov.br" },
];

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const ProjectTitle = standalone ? "h2" : "h3";
  const visibleProjects = standalone ? projects : projects.slice(0, 3);
  return (
    <section id="projetos" className="section-space scroll-mt-16">
      <div className="container-shell">
        <Reveal {...(standalone ? { initial: false as const } : {})}>
          {standalone ? (
            <div className="mb-10 max-w-3xl">
              <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">Projetos</h1>
              <p className="mt-4 text-lg text-muted-foreground">Sistemas institucionais, aplicações web e projetos pessoais de engenharia de software.</p>
            </div>
          ) : <SectionHeading number="03" label="PROJETOS" title="Projetos em destaque" description="Trabalhos que demonstram minha experiência com backend, integração e automação." />}
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <Reveal key={project.name} {...(standalone ? { initial: false as const } : {})} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-border bg-background p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[.1em] text-accent">{project.context}</p>
                <ProjectTitle className="mt-4 text-2xl font-medium leading-tight tracking-[-0.035em]">{project.name}</ProjectTitle>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                  {project.technologies.map((item) => <li key={item} className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground">{item}</li>)}
                </ul>
                {(project.href || project.repository) && <div className="mt-6 flex flex-wrap gap-4">
                  {project.repository && <a href={`${socialLinks.github}/${project.repository}`} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-2 text-sm font-medium"><Code2 className="size-4" aria-hidden="true" /> Código-fonte</a>}
                  {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-2 text-sm font-medium">{project.linkLabel ?? "Acessar projeto"} <ArrowUpRight className="size-4" aria-hidden="true" /></a>}
                </div>}
              </article>
            </Reveal>
          ))}
        </div>
        {standalone ? (
          <>
            <Reveal initial={false}>
              <section className="mt-12 border-t border-border pt-8" aria-labelledby="sites-heading">
                <h2 id="sites-heading" className="text-2xl font-medium">Sites institucionais</h2>
                <p className="mt-3 text-muted-foreground">Portais públicos em que participei do desenvolvimento ou evolução.</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {institutionalSites.map((site) => <li key={site.name}><a href={site.url} target="_blank" rel="noreferrer" className="flex min-h-16 items-center justify-between gap-3 rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:text-accent">{site.name}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a></li>)}
                </ul>
              </section>
            </Reveal>
            <Reveal initial={false}>
              <section className="mt-10 border-t border-border pt-8" aria-labelledby="research-project-heading">
                <h2 id="research-project-heading" className="text-2xl font-medium">Produção acadêmica</h2>
                <p className="mt-3 text-muted-foreground">Conectividade pública e camada digital urbana em Salvador — artigo apresentado no XXIII SARU e publicado nos anais.</p>
                <Link href="/pesquisa/" className="text-link mt-5 inline-flex items-center gap-2 text-sm font-medium">Explorar a pesquisa <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
              </section>
            </Reveal>
          </>
        ) : (
          <Link href="/projetos/" className="text-link mt-8 inline-flex items-center gap-2 font-medium">Ver todos os projetos <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        )}
      </div>
    </section>
  );
}

import { ArrowUpRight, Code2, Layers3 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { socialLinks } from "@/lib/constants";

const technologies = ["Next.js", "React", "TypeScript", "Tailwind CSS"] as const;

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const ProjectTitle = standalone ? "h2" : "h3";
  return (
    <section id="projetos" className="section-space scroll-mt-16">
      <div className="container-shell">
        <Reveal {...(standalone ? { initial: false as const } : {})}>
          {standalone ? (
            <div className="mb-10 max-w-3xl">
              <h1 className="font-serif text-5xl tracking-tight sm:text-7xl">Projetos</h1>
              <p className="mt-4 text-lg text-muted-foreground">Projetos e experiências de desenvolvimento.</p>
            </div>
          ) : <SectionHeading
            number="03"
            label="PROJETOS"
            title="Projetos e experiências de desenvolvimento."
            description="Projetos pessoais e experiências profissionais, com contexto e tecnologias utilizadas."
          />}
        </Reveal>

        <Reveal {...(standalone ? { initial: false as const } : {})}>
          <article className="project-feature">
            <div className="project-feature-visual" aria-hidden="true">
              <span className="project-feature-index">001</span>
              <div className="project-feature-mark">RM<span>.</span></div>
              <div className="project-feature-lines"><i /><i /><i /></div>
              <span className="project-feature-version">PORTFÓLIO / V2</span>
            </div>

            <div className="project-feature-content">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[.12em] text-accent">Projeto pessoal</span>
                <Layers3 className="size-5 text-muted-foreground" aria-hidden="true" />
              </div>
              <ProjectTitle className="mt-10 text-3xl font-medium tracking-[-0.045em] md:text-4xl">Portfólio profissional</ProjectTitle>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Reconstrução da minha presença profissional como um produto digital: uma experiência responsiva, acessível e preparada para receber projetos e aprendizados reais.</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                {technologies.map((technology) => <li key={technology} className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground">{technology}</li>)}
              </ul>
              <div className="mt-9 flex flex-wrap gap-5">
                <a href={`${socialLinks.github}/portfolio`} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-2 text-sm font-medium"><Code2 className="size-4" aria-hidden="true" /> Ver projeto</a>
                <a href={socialLinks.portfolio} target="_blank" rel="noreferrer" className="text-link inline-flex items-center gap-2 text-sm font-medium">Acessar site <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal {...(standalone ? { initial: false as const } : {})}>
            <article className="h-full rounded-xl border border-border bg-background p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[.12em] text-accent">Projeto pessoal · Automação</p>
              <ProjectTitle className="mt-4 text-3xl font-medium tracking-[-0.045em]">Chess Bot</ProjectTitle>
              <p className="mt-4 leading-relaxed text-muted-foreground">Experimento de automação de xadrez em Android. O pipeline captura a tela, reconhece as peças, converte a posição em FEN, consulta o Stockfish e executa jogadas com ADB. O projeto documenta visão computacional e integração entre componentes de software em ambiente de estudo.</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                {["Python", "OpenCV", "ADB", "Stockfish", "FEN"].map((item) => <li key={item} className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground">{item}</li>)}
              </ul>
              <a href={`${socialLinks.github}/chess_bot_duolingo`} target="_blank" rel="noreferrer" className="text-link mt-7 inline-flex items-center gap-2 text-sm font-medium"><Code2 className="size-4" aria-hidden="true" /> Ver código no GitHub</a>
            </article>
          </Reveal>
          <Reveal {...(standalone ? { initial: false as const } : {})}>
            <article className="h-full rounded-xl border border-border bg-background p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[.12em] text-accent">Experiência profissional · SEMIT</p>
              <ProjectTitle className="mt-4 text-3xl font-medium tracking-[-0.045em]">Sistema de Avaliação de Desempenho</ProjectTitle>
              <p className="mt-4 leading-relaxed text-muted-foreground">Participação no desenvolvimento e evolução de um sistema de avaliação, com autenticação, perfis de acesso, regras de negócio, persistência de dados e organização das etapas do processo. Código e dados institucionais não são disponibilizados neste portfólio.</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
                {["PHP", "WordPress", "MySQL", "Engenharia de software"].map((item) => <li key={item} className="rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-muted-foreground">{item}</li>)}
              </ul>
            </article>
          </Reveal>
        </div>
        <Reveal {...(standalone ? { initial: false as const } : {})}>
          <div className="mt-8 rounded-xl border border-border p-7 sm:p-9">
            <ProjectTitle className="text-2xl font-medium">Produção acadêmica</ProjectTitle>
            <p className="mt-3 text-muted-foreground">Conectividade pública e camada digital urbana em Salvador: pesquisa territorial sobre o programa Conecta Salvador.</p>
            <Link href="/pesquisa/" className="text-link mt-5 inline-flex items-center gap-2 text-sm font-medium">Explorar a pesquisa <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

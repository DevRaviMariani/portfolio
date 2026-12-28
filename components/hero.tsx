import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/hero-visual";
import Link from "next/link";

export function Hero() {
  return (
    <section id="inicio" className="container-shell grid min-h-svh scroll-mt-20 items-center gap-14 pb-16 pt-28 lg:grid-cols-[1.08fr_.92fr] lg:items-start lg:gap-20 lg:py-28">
      <div className="max-w-3xl">
        <p className="eyebrow">DESENVOLVEDOR DE SOFTWARE</p>
        <h1 className="mt-7 text-[clamp(2.75rem,7vw,4.75rem)] font-medium leading-[.98] tracking-[-0.06em] text-balance">
          Ravi Mariani<span className="text-accent">.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-tight tracking-[-0.035em]">
          Backend, sistemas web <span className="text-muted-foreground">e automação.</span>
        </p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Desenvolvo soluções backend com PHP, Python e SQL, com experiência em sistemas web, implantação de aplicações e pesquisa em tecnologia.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/projetos/">Ver projetos <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="outline">
            <a href="https://www.linkedin.com/in/ravi-mariani-75146231b/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </Button>
        </div>
        <a className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-accent underline underline-offset-4" href={`${process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? ""}/Curriculo_Ravi_Mariani_Publico.pdf`} download>Baixar currículo (PDF) <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-accent underline underline-offset-4" href="/pesquisa/">Explorar minha pesquisa <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium">
          <Link className="text-link" href="/#experiencia">Experiência profissional</Link>
          <a className="text-link" href="https://github.com/DevRaviMariani" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-xl lg:max-w-none">
        <HeroVisual />
      </div>
    </section>
  );
}

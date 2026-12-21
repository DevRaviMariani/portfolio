import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { socialLinks } from "@/lib/constants";

export function Experience() {
  return (
    <section id="experiencia" className="section-space scroll-mt-16">
      <div className="container-shell">
        <Reveal><SectionHeading number="05" label="EXPERIÊNCIA" title="Experiência profissional" /></Reveal>
        <Reveal>
          <article className="grid gap-7 border-y border-border py-9 md:grid-cols-[170px_1fr] md:gap-12 md:py-12">
            <p className="font-mono text-xs text-accent">JUL/2025 — ATUAL</p>
            <div className="max-w-3xl">
              <h3 className="text-2xl font-medium leading-tight tracking-[-0.035em] md:text-[1.7rem]">Estagiário em Análise e Desenvolvimento de Sistemas e Sites <span className="text-muted-foreground">(Ambientes Web)</span></h3>
              <p className="mt-3 font-medium">Secretaria Municipal de Inovação e Tecnologia da Cidade de Salvador — SEMIT</p>
              <p className="mt-6 leading-relaxed text-muted-foreground">Atuação no desenvolvimento, manutenção e suporte de sites e sistemas web, principalmente com WordPress, PHP, HTML, CSS, JavaScript e bancos de dados, além de integrações, documentação técnica, suporte a usuários e apoio na implementação de soluções digitais.</p>
              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                {[
                  { value: "40+", label: "sites institucionais em manutenção e evolução" },
                  { value: "20+", label: "sites com correções de indexação" },
                  { value: "10+", label: "treinamentos e apresentações" },
                ].map((result) => (
                  <div key={result.label} className="flex flex-col-reverse justify-end bg-background p-5">
                    <dt className="mt-2 text-sm leading-relaxed text-muted-foreground">{result.label}</dt>
                    <dd className="text-3xl font-semibold tracking-tight text-accent">{result.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>Desenvolvimento de temas, plugins, funcionalidades e integrações em PHP, Laravel, WordPress e MySQL, incluindo autenticação, regras de negócio e persistência de dados.</li>
                <li>Implantação e migração de portais com GitLab, Docker e OKD, incluindo configuração de ambientes e armazenamento compatível com S3.</li>
                <li>Documentação técnica, indexação com Search Console, acessibilidade baseada nas WCAG, automação com Google Apps Script.</li>
                <li>Capacitação de clientes e usuários no uso do WordPress e realização de um treinamento técnico interno sobre Git, Docker e OKD.</li>
              </ul>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-link mt-8 inline-flex items-center gap-2 text-sm font-medium">Ver trajetória completa no LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" /></a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

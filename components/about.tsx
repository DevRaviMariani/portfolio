import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const education = [
  { institution: "UCSAL", course: "Análise e Desenvolvimento de Sistemas", status: "Previsão: jul/2028" },
  { institution: "SENAI", course: "Técnico em Desenvolvimento de Sistemas", status: "Concluído" },
] as const;

export function About() {
  return (
    <section id="sobre" className="section-space scroll-mt-16 border-t border-border">
      <div className="container-shell">
        <Reveal><SectionHeading number="01" label="SOBRE" title="Formação e trajetória" /></Reveal>
        <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p><strong className="font-medium text-foreground">Técnico em Desenvolvimento de Sistemas pelo SENAI</strong> e graduando em Análise e Desenvolvimento de Sistemas na Universidade Católica do Salvador (UCSAL).</p>
            <p>Desde julho de 2025, atuo como estagiário de desenvolvimento de software na Secretaria Municipal de Inovação e Tecnologia (SEMIT), com experiência prática em <strong className="font-medium text-foreground">aplicações web, WordPress, PHP, JavaScript e bancos de dados</strong>.</p>
            <p>Meu foco é <strong className="font-medium text-foreground">backend, automação com Python e engenharia de software</strong>. Tenho vivência em implantação com GitLab, Docker e OKD e desenvolvo experimentos com visão computacional e IA aplicada. Também realizo pesquisa acadêmica sobre infraestrutura digital urbana e mantenho o interesse em IA na educação.</p>
          </Reveal>
          <div className="border-t border-border">
            {education.map((item, index) => (
              <Reveal key={item.institution} delay={index * 0.06} className="grid gap-4 border-b border-border py-7 sm:grid-cols-[120px_1fr_auto] sm:items-center">
                <div className="flex items-center gap-3"><GraduationCap className="size-4 text-accent" aria-hidden="true" /><strong className="font-mono text-sm">{item.institution}</strong></div>
                <p className="text-sm leading-relaxed">{item.course}</p>
                <span className="font-mono text-xs text-muted-foreground">{item.status}</span>
              </Reveal>
            ))}
            <Reveal className="space-y-3 border-b border-border py-7">
              <h3 className="text-sm font-semibold">Certificações e idiomas</h3>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>Fortinet Certified Fundamentals in Cybersecurity (2025)</li>
                <li>Getting Started in Cybersecurity 3.0</li>
                <li>Introduction to the Threat Landscape 3.0</li>
                <li>Inglês intermediário · leitura de documentação técnica · certificado de conclusão do curso de inglês do Duolingo</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

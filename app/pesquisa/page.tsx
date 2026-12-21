import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MindMap, ResearchTopics, TopicIndex } from "@/components/research/topics";
import { researchAuthor, researchTitle } from "@/lib/research-content";
import { count, neighborhoods, represented, squaresAndLargos } from "@/lib/research-data";
import "./research.css";

const description = "Pesquisa de Ravi Brandão Mariani Passos sobre a distribuição territorial dos registros do Conecta Salvador e o papel da conectividade pública em sistemas digitais urbanos.";

export const metadata: Metadata = {
  title: researchTitle,
  description,
  alternates: { canonical: "./" },
  openGraph: { title: researchTitle, description, url: "./", type: "article", authors: [researchAuthor], locale: "pt_BR" },
  twitter: { card: "summary_large_image", title: researchTitle, description },
};

const sections = [
  ["resultados", "Resultados e mapa"],
  ["mapa-integral", "Mapa integral"],
  ["explorar", "Todos os temas"],
  ["publicacao", "Publicação"],
] as const;

export default function ResearchPage() {
  return (
    <main id="conteudo" tabIndex={-1} className="research-page container-shell">
      <section className="research-hero" aria-labelledby="research-title">
        <div className="research-lead">
          <p className="eyebrow">ARTIGO CIENTÍFICO · 2026</p>
          <h1 id="research-title">{researchTitle}</h1>
          <p className="research-author">{researchAuthor}</p>
          <p>Como se distribuem os registros de conectividade pública em Salvador? O que seria necessário para articular essa infraestrutura a dados, representações e serviços urbanos?</p>
          <a className="research-cta" href="#explorar">Explorar a pesquisa <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <figure className="research-overview">
          <figcaption>Conecta Salvador</figcaption>
          <strong>{count}</strong>
          <span>registros classificados como atuais</span>
          <svg viewBox="0 0 260 64" aria-hidden="true">
            <path d="M130 1V63M45 63V45H215V63" />
            <circle cx="45" cy="63" r="3" /><circle cx="130" cy="63" r="3" /><circle cx="215" cy="63" r="3" />
          </svg>
          <dl>
            <div><dt>Bairros no recorte</dt><dd>{neighborhoods.length}</dd></div>
            <div><dt>Bairros com registros</dt><dd>{represented}</dd></div>
            <div><dt>Registros em praças e largos</dt><dd>{squaresAndLargos}</dd></div>
          </dl>
          <a href="#resultados">Ver os resultados <ArrowUpRight size={16} aria-hidden="true" /></a>
        </figure>
      </section>
      <nav aria-label="Navegação da pesquisa" className="research-nav">
        {sections.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}
      </nav>
      <section className="research-section editorial-status" id="publicacao" aria-labelledby="publication-heading">
        <h2 id="publication-heading">Situação editorial</h2>
        <dl>
          <div><dt>XXIII SARU</dt><dd>Artigo aceito, apresentado e publicado nos anais do XXIII SARU. Link oficial a inserir.</dd></div>
          <div><dt>Revista SEP</dt><dd>Artigo selecionado para publicação. Edição oficial pendente.</dd></div>
          <div><dt>DOI</dt><dd>DOI ainda pendente. Os links oficiais serão adicionados assim que estiverem disponíveis.</dd></div>
        </dl>
        <p>Esta página apresenta uma extensão digital e educativa do estudo. A disponibilização do PDF, identificado como manuscrito do autor, depende de autorização editorial.</p>
      </section>
      <section className="research-section" id="explorar" aria-labelledby="explore-heading">
        <h2 id="explore-heading">Explore por tema</h2>
        <TopicIndex />
      </section>
      <MindMap />
      <ResearchTopics group="aplicada" />
      <ResearchTopics group="fundamentos" />
    </main>
  );
}

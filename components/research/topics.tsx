import { ArrowDown, ArrowUpRight, Layers3 } from "lucide-react";
import { applied, fundamentals, mindMap, researchQuestion, type Topic } from "@/lib/research-content";
import { count, neighborhoods } from "@/lib/research-data";
import { Comparisons, ResultsCharts } from "./charts";
import { TerritorialMap } from "./territorial-map";

function Formulas({ applied }: { applied: boolean }) {
  const formulas = [
    ["Participação", "100 × N", applied ? String(count) : "T", "% dos registros"],
    ["Por área", "N", "A", "registros por km²"],
    ["Por população", "10.000 × N", "P", "registros por 10 mil habitantes"],
  ];
  return <div className="formula-grid">
    {formulas.map(([title, numerator, denominator, unit]) => (
      <figure key={title} className="formula">
        <figcaption>{title}</figcaption>
        <span className="sr-only">{numerator} dividido por {denominator}</span>
        <span className="fraction" aria-hidden="true">
          <span aria-hidden="true">{numerator}</span><span aria-hidden="true">{denominator}</span>
        </span>
        <small>{unit}</small>
      </figure>
    ))}
  </div>;
}

function Geography() {
  return <figure className="diagram-figure">
    <svg className="geometry-diagram" viewBox="0 0 420 170" role="img" aria-label="Esquema de seis pontos distribuídos entre dois polígonos">
      <path d="M40 40L170 16 232 74 160 153 32 134Z" fill="var(--accent-soft)" stroke="var(--accent)" />
      <path d="M170 16L392 40 375 143 232 150 232 74Z" fill="var(--surface)" stroke="var(--accent)" />
      {[[82, 68], [122, 116], [173, 77], [277, 58], [330, 84], [359, 113]].map(([x, y]) => (
        <circle cx={x} cy={y} r="5" key={x} fill="var(--accent)" />
      ))}
    </svg>
    <figcaption>Esquema didático de atribuição ponto em polígono. A malha real está no <a href="#resultados">mapa de resultados</a>.</figcaption>
  </figure>;
}

function Statistics() {
  return <figure className="diagram-figure">
    <svg className="geometry-diagram scatter" viewBox="0 0 420 152" role="img" aria-label="Exemplo didático de associação monotônica positiva">
      <path className="chart-axis" d="M25 10V130H396" />
      {[[45, 118], [75, 113], [110, 104], [159, 101], [191, 86], [231, 80], [273, 55], [308, 57], [345, 41], [380, 23]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" />
      ))}
    </svg>
    <div className="stat-scale"><span>−1 · negativa</span><span>0 · pouca associação</span><span>+1 · positiva</span></div>
    <figcaption>Exemplo didático. Os diagramas de dispersão do estudo estão em <a href="#interpretacao">Interpretação</a>.</figcaption>
  </figure>;
}

function TopicArticle({ topic }: { topic: Topic }) {
  const flow = topic.visual === "flow";
  const layers = topic.visual === "layers";
  const hubNames: Partial<Record<string, string>> = { udt: "Urban Digital Twin", python: "Python", territorio: "Objetos e ações" };
  const hub = hubNames[topic.id];
  const listStyle = flow ? "topic-flow" : layers ? "topic-layers" : hub ? "topic-cards topic-hub-branches" : "topic-cards";
  return (
    <article id={topic.id} className="research-topic" aria-labelledby={topic.id + "-heading"}>
      <div className="topic-heading">
        <h3 id={topic.id + "-heading"}>{topic.title}</h3>
        <a className="topic-permalink" href={"#" + topic.id} aria-label={"Link direto para " + topic.title}>#</a>
      </div>
      <p className="topic-intro">{topic.intro}</p>
      {topic.visual === "formulas" && <Formulas applied={topic.id === "calculos"} />}
      {topic.visual === "geography" && <Geography />}
      {topic.visual === "statistics" && <Statistics />}
      {topic.visual === "results" && <><ResultsCharts /><TerritorialMap /></>}
      {topic.visual === "comparison" && <Comparisons />}
      {topic.visual === "summary" && <p className="summary-link"><a href="#mapa-integral">Abrir o mapa integral <ArrowUpRight size={16} aria-hidden="true" /></a></p>}
      {hub && <div className="topic-hub"><strong>{hub}</strong><ArrowDown size={17} aria-hidden="true" /></div>}
      <ul className={listStyle}>
        {topic.items.map(([title, detail]) => (
          <li key={title}>
            {layers && <Layers3 size={20} aria-hidden="true" />}
            <div><strong>{title}</strong><p>{detail}</p></div>
          </li>
        ))}
      </ul>
      <p className="topic-takeaway">{topic.takeaway}</p>
      <p className="figure-note">{topic.source}</p>
    </article>
  );
}

export function TopicIndex() {
  return (
    <div className="topic-index">
      {([["Pesquisa aplicada", applied], ["Fundamentos", fundamentals]] as const).map(([title, items]) => (
        <div key={title}>
          <h3>{title}</h3>
          <ul>
            {items.map(({ id, title }) => <li key={id}><a href={"#" + id}>{title}<ArrowUpRight size={15} aria-hidden="true" /></a></li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ResearchTopics({ group }: { group: "aplicada" | "fundamentos" }) {
  const isApplied = group === "aplicada";
  return (
    <section className="research-section" id={group} aria-labelledby={group + "-heading"}>
      <h2 id={group + "-heading"}>{isApplied ? "Pesquisa aplicada" : "Fundamentos"}</h2>
      {(isApplied ? applied : fundamentals).map((topic) => <TopicArticle key={topic.id} topic={topic} />)}
    </section>
  );
}

export function MindMap() {
  return (
    <section id="mapa-integral" className="research-section" aria-labelledby="mind-map-heading">
      <h2 id="mind-map-heading">Mapa integral do artigo</h2>
      <p className="mind-question">{researchQuestion}</p>
      <div className="mind-map">
        <div className="mind-root">
          <strong>{count} registros · {neighborhoods.length} bairros</strong>
          <span>Perfil cadastral e interpretação condicional</span>
          <ArrowDown size={19} aria-hidden="true" />
        </div>
        <ul>
          {mindMap.map(({ title, branches }) => (
            <li key={title}>
              <details>
                <summary>{title}</summary>
                <ul>
                  {branches.map(([label, detail, target]) => (
                    <li key={label}><a href={"#" + target}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a><p>{detail}</p></li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { count, format, metricValue, neighborhoods, represented, squaresAndLargos, topFive, types } from "@/lib/research-data";

function Bars({ title, rows, total, digits = 0 }: {
  title: string;
  rows: readonly { name: string; value: number }[];
  total: number;
  digits?: number;
}) {
  return (
    <figure className="chart-panel">
      <figcaption><h4>{title}</h4></figcaption>
      <ul className="bars">
        {rows.map(({ name, value }) => (
          <li key={name}>
            <span>{name}</span><strong>{format(value, digits)}</strong>
            <span className="bar-track" aria-hidden="true"><i style={{ width: (100 * value / total) + "%" }} /></span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function ResultsCharts() {
  const total = neighborhoods.length;
  const percentage = 100 * represented / total;
  const unrepresented = total - represented;
  return (
    <>
      <div className="research-chart-grid">
        <figure className="chart-panel">
          <figcaption><h4>Presença cadastral</h4></figcaption>
          <div className="ring-layout">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="48" className="ring-base" />
              <circle cx="60" cy="60" r="48" className="ring-value" transform="rotate(-90 60 60)"
                pathLength="100" strokeDasharray={percentage + " " + (100 - percentage)} />
              <text x="60" y="66" textAnchor="middle">{total}</text>
            </svg>
            <ul>
              <li><strong>{represented} bairros</strong> com registros · {format(percentage, 2)}%</li>
              <li><strong>{unrepresented} bairros</strong> sem registros · {format(100 - percentage, 2)}%</li>
            </ul>
          </div>
        </figure>
        <Bars title={"Tipologia dos " + count + " registros"} rows={types} total={count} />
      </div>
      <p className="figure-note">{squaresAndLargos} registros em praças e largos · {format(100 * squaresAndLargos / count, 2)}%.</p>
      <Bars title="Cinco maiores contagens" rows={topFive.map((bairro) => ({ name: bairro.name, value: bairro.count }))} total={topFive[0].count} />
    </>
  );
}

export function Comparisons() {
  const names = ["Itapuã", "Rio Vermelho", "Vale das Pedrinhas", "Amaralina", "Centro", "Aeroporto"];
  const rows = names.map((name) => neighborhoods.find((bairro) => bairro.name === name)!);
  const highlights = rows.filter((bairro) => ["Itapuã", "Vale das Pedrinhas", "Amaralina"].includes(bairro.name));
  const comparisons = [
    { label: "Contagem", metric: "count", scale: 16, digits: 0 },
    { label: "Por km²", metric: "area", scale: 13, digits: 3 },
    { label: "Por 10 mil habitantes", metric: "population", scale: 9, digits: 3 },
  ] as const;
  return (
    <>
      <div className="comparison-charts">
        {comparisons.map(({ label, metric, scale, digits }) => (
          <Bars key={metric} title={label} total={scale} digits={digits}
            rows={highlights.map((bairro) => ({ name: bairro.name, value: metricValue(bairro, metric) ?? 0 }))} />
        ))}
      </div>
      <div className="data-table" tabIndex={0} role="region" aria-label="Tabela comparativa dos bairros">
        <table>
          <caption>Contrastes entre contagem e razões cadastrais</caption>
          <thead><tr><th scope="col">Bairro</th><th scope="col">Registros</th><th scope="col">Por km²</th><th scope="col">Por 10 mil hab.</th></tr></thead>
          <tbody>
            {rows.map((row) => {
              const population = metricValue(row, "population");
              return <tr key={row.name}><th scope="row">{row.name}</th><td>{row.count}</td><td>{format(row.count / row.area, 3)}</td><td>{population === null ? "Inaplicável" : format(population, 3)}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="research-chart-grid">
        <Scatter field="population" axesLabel="Habitantes" title="Contagem e população" coefficient="0,3725" />
        <Scatter field="area" axesLabel="Área do bairro (km²)" title="Contagem e área" coefficient="0,3883" />
      </div>
      <p className="figure-note">Cada ponto representa um bairro. Os 98 bairros com contagem zero estão incluídos e alguns pontos se sobrepõem.</p>
    </>
  );
}

function Scatter({ field, axesLabel, title, coefficient }: {
  field: "population" | "area"; axesLabel: string; title: string; coefficient: string;
}) {
  const max = Math.max(...neighborhoods.map((row) => row[field]));
  const largestCount = topFive[0].count;
  return (
    <figure className="chart-panel scatter">
      <figcaption><h4>{title}</h4><p>Spearman ρ = {coefficient} · {neighborhoods.length} bairros</p></figcaption>
      <svg viewBox="0 0 320 174" role="img" aria-label={title + ". Associação positiva de magnitude limitada."}>
        <path d="M32 12V146H309" className="chart-axis" />
        <text x="26" y="22" textAnchor="end">{largestCount}</text>
        <text x="26" y="148" textAnchor="end">0</text>
        <text x="32" y="165">0</text>
        <text x="306" y="165" textAnchor="end">{format(max, field === "area" ? 1 : 0)}</text>
        {neighborhoods.map((bairro) => (
          <circle key={bairro.name} cx={36 + 268 * bairro[field] / max} cy={143 - 125 * bairro.count / largestCount} r="2.5">
            <title>{`${bairro.name} · ${bairro.count} registros · ${format(bairro[field], field === "area" ? 3 : 0)} ${field === "area" ? "km²" : "habitantes"}`}</title>
          </circle>
        ))}
      </svg>
      <p className="figure-note">{axesLabel} no eixo horizontal e registros no vertical.</p>
    </figure>
  );
}

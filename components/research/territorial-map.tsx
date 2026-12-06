"use client";

import { useEffect, useRef, useState } from "react";
import { format, metricLabels, metricValue, neighborhoods, type Metric } from "@/lib/research-data";

const thresholds: Record<Metric, number[]> = {
  count: [1, 3, 6, 9],
  area: [1, 3, 6],
  population: [1, 3, 6],
};

export function TerritorialMap() {
  const basePath = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? "";
  const figure = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [paths, setPaths] = useState<string[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [metric, setMetric] = useState<Metric>("count");
  const [selected, setSelected] = useState(neighborhoods.findIndex((bairro) => bairro.name === "Itapuã"));
  const neighborhood = neighborhoods[selected];
  const limits = thresholds[metric];

  useEffect(() => {
    const target = figure.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    fetch(basePath + "/bairros-mapa.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Mapa indisponível");
        return response.json();
      })
      .then((data: unknown) => {
        if (!Array.isArray(data) || data.length !== neighborhoods.length || data.some((path) => typeof path !== "string")) {
          throw new Error("Geometria inválida");
        }
        setPaths(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [visible, basePath, attempt]);

  function color(index: number) {
    const value = metricValue(neighborhoods[index], metric);
    if (value === null) return "na";
    if (value === 0) return "0";
    return String(1 + limits.filter((limit) => value > limit).length);
  }

  const labels = metric === "count"
    ? ["0", "1", "2–3", "4–6", "7–9", "16"]
    : ["0", "> 0 a 1", "> 1 a 3", "> 3 a 6", "> 6"];

  return (
    <figure className="territorial-map" ref={figure} aria-labelledby="map-caption">
      <figcaption id="map-caption">
        <h4>Distribuição por bairro</h4>
        <p>Explore os 171 bairros da camada CONDER/Censo 2022. Norte para cima. A escala de cores muda com o indicador.</p>
      </figcaption>
      <div className="map-layout">
        <div className="map-drawing">
          {paths ? (
            <svg viewBox="0 0 784 604" aria-hidden="true" focusable="false">
              <defs>
                <pattern id="map-na" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path d="M 0 0 V 5" stroke="var(--muted)" strokeWidth="2" />
                </pattern>
              </defs>
              {paths.map((path, index) => (
                <path key={neighborhoods[index].name} d={path} fillRule="evenodd" data-level={color(index)}
                  onClick={() => setSelected(index)}>
                  <title>{neighborhoods[index].name}</title>
                </path>
              ))}
              <path className="map-selected" d={paths[selected]} fillRule="evenodd" pointerEvents="none" />
            </svg>
          ) : failed ? (
            <div className="map-placeholder">
              <p role="status">A geometria está indisponível. Os indicadores continuam disponíveis por bairro.</p>
              <button type="button" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Tentar novamente</button>
            </div>
          ) : (
            <div className="map-placeholder"><p>Carregando o mapa ao aproximar da seção.</p></div>
          )}
        </div>
        <div className="map-controls">
          <label htmlFor="map-metric">Indicador</label>
          <select id="map-metric" value={metric} onChange={(event) => setMetric(event.target.value as Metric)}>
            {Object.entries(metricLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <label htmlFor="map-neighborhood">Bairro</label>
          <select id="map-neighborhood" value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
            {neighborhoods.map((bairro, index) => <option key={bairro.name} value={index}>{bairro.name}</option>)}
          </select>
          <dl className="map-values" aria-live="polite" aria-label={neighborhood.name}>
            <div><dt>Registros</dt><dd>{format(neighborhood.count)}</dd></div>
            <div><dt>Área</dt><dd>{format(neighborhood.area, 3)} km²</dd></div>
            <div><dt>População</dt><dd>{format(neighborhood.population)}</dd></div>
            <div><dt>Registros/km²</dt><dd>{format(metricValue(neighborhood, "area") ?? 0, 3)}</dd></div>
            <div><dt>Registros/10 mil habitantes</dt><dd>{neighborhood.population ? format(metricValue(neighborhood, "population") ?? 0, 3) : "Inaplicável"}</dd></div>
          </dl>
        </div>
      </div>
      <ul className="map-legend" aria-label={"Faixas do mapa, " + metricLabels[metric]}>
        {labels.map((label, index) => <li key={label}><span aria-hidden="true" data-level={index} />{label}</li>)}
        {metric === "population" && <li><span aria-hidden="true" data-level="na" />Inaplicável</li>}
      </ul>
      <p className="figure-note">Fonte: cadastro do Conecta Salvador e camada CONDER com população de 2022. A geometria foi ajustada à escala de exibição. As áreas e razões vêm da planilha final, calculadas com as geometrias projetadas do estudo.</p>
    </figure>
  );
}

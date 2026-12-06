import neighborhoods from "@/data/bairros.json";
import types from "@/data/tipologias.json";

export { neighborhoods, types };

export const count = neighborhoods.reduce((total, bairro) => total + bairro.count, 0);
export const represented = neighborhoods.filter((bairro) => bairro.count > 0).length;
export const topFive = [...neighborhoods].sort((a, b) => b.count - a.count).slice(0, 5);
export const squaresAndLargos = types.slice(0, 2).reduce((total, type) => total + type.value, 0);

export type Neighborhood = (typeof neighborhoods)[number];
export type Metric = "count" | "area" | "population";

export const metricLabels: Record<Metric, string> = {
  count: "Registros",
  area: "Registros por km²",
  population: "Registros por 10 mil habitantes",
};

export function metricValue(bairro: Neighborhood, metric: Metric) {
  if (metric === "area") return bairro.count / bairro.area;
  if (metric === "population") return bairro.population ? (10_000 * bairro.count) / bairro.population : null;
  return bairro.count;
}

export function format(value: number, digits = 0) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

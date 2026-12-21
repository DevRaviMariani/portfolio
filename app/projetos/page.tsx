import type { Metadata } from "next";
import { Projects } from "@/components/projects";

const title = "Projetos | Ravi Mariani";
const description = "Projetos de Ravi Mariani: Chess Bot em Python, portfólio Next.js, sistema de avaliação de desempenho e engenharia de software.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: { title, description, url: "./", type: "website", locale: "pt_BR" },
  twitter: { card: "summary_large_image", title, description },
};

export default function ProjectsPage() {
  return <main id="conteudo" tabIndex={-1} className="pt-18"><Projects standalone /></main>;
}

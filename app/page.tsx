import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Stack } from "@/components/stack";

export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Stack />
      <Experience />
      <Contact />
    </main>
  );
}

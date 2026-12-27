import Image from "next/image";
import portrait from "@/public/ravi-mariani.webp";

export function HeroVisual() {
  return (
    <figure>
      <div className="portrait">
        <Image src={portrait} alt="Retrato de Ravi Mariani"
          sizes="(max-width: 1023px) 136px, 176px" preload />
      </div>
      <figcaption className="portrait-caption">
        <dl>
          <div><dt>Atuação atual</dt><dd>Desenvolvimento de software</dd></div>
          <div><dt>Formação</dt><dd>ADS · UCSAL · previsão jul/2028</dd></div>
          <div><dt>Foco técnico</dt><dd>Backend, automação e IA aplicada</dd></div>
        </dl>
      </figcaption>
    </figure>
  );
}

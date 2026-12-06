import Image from "next/image";
import portrait from "@/public/ravi-mariani.webp";

export function HeroVisual() {
  return (
    <figure>
      <Image src={portrait} alt="Retrato de Ravi Mariani" className="portrait"
        sizes="(max-width: 1023px) 90vw, 480px" preload />
      <figcaption className="portrait-caption">
        <dl>
          <div><dt>Atuação atual</dt><dd>Sites e sistemas na SEMIT</dd></div>
          <div><dt>Formação</dt><dd>ADS · UCSAL · 3/5</dd></div>
          <div><dt>Interesses</dt><dd>AIED, sistemas de IA e ambiente web</dd></div>
        </dl>
      </figcaption>
    </figure>
  );
}

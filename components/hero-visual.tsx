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
          <div><dt>Atuação atual</dt><dd>Sites e sistemas na SEMIT</dd></div>
          <div><dt>Formação</dt><dd>ADS · UCSAL · 4/5</dd></div>
          <div><dt>Interesses</dt><dd>AIED, sistemas de IA e ambiente web</dd></div>
        </dl>
      </figcaption>
    </figure>
  );
}

import { ArrowDown, ArrowUpRight, Braces, Check, Code2, Layers3, Sparkles } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <Reveal><p className="eyebrow"><span className="eyebrow-line" /> Tecnologia que move empresas</p></Reveal>
          <Reveal delay={80}><h1>Transformamos ideias em <em>soluções digitais.</em></h1></Reveal>
          <Reveal delay={150}><p className="hero-description">{site.intro}</p></Reveal>
          <Reveal delay={220}>
            <div className="hero-actions">
              <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Solicitar orçamento <ArrowUpRight size={17} aria-hidden /></a>
              <a className="button button-outline" href="#solucoes">Conhecer soluções <ArrowDown size={16} aria-hidden /></a>
            </div>
            <p className="hero-note"><Check size={15} aria-hidden /> Desenvolvimento sob medida para o seu negócio</p>
          </Reveal>
        </div>
        <Reveal delay={130} className="hero-art-wrap">
          <div className="tech-scene" aria-label="Interface digital SantiagoTech">
            <div className="scene-orbit scene-orbit-one" /><div className="scene-orbit scene-orbit-two" />
            <div className="scene-window">
              <div className="window-bar"><span /><span /><span /><b>santiagotech.dev</b><Code2 size={15} /></div>
              <div className="window-body">
                <div className="code-lines" aria-hidden="true"><i>01</i><code><b>const</b> ideia = <strong>"seu negócio"</strong>;</code><i>02</i><code><b>function</b> <strong>crescer</strong>() &#123;</code><i>03</i><code>&nbsp;&nbsp;<em>estratégia</em> + tecnologia;</code><i>04</i><code>&#125;</code></div>
                <div className="scene-brand"><img src="/santiagotech-logo.jpeg" alt="Logo SantiagoTech" /></div>
              </div>
              <div className="window-foot"><span><span className="status-dot" /> Projeto em construção</span><span>01 / 04</span></div>
            </div>
            <div className="scene-chip chip-top"><Braces size={17} /><span>Feito sob medida</span></div>
            <div className="scene-chip chip-bottom"><Layers3 size={17} /><span>Sites & sistemas</span></div>
            <div className="scene-spark"><Sparkles size={18} /></div>
          </div>
        </Reveal>
      </div>
      <a href="#beneficios" className="hero-scroll" aria-label="Rolar para os benefícios"><span /> Role para explorar</a>
    </section>
  );
}

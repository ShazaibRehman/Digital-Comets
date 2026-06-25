import { HeroHeading } from './shared/HeroHeading';

export function Hero() {
  return (
    <section className="hero">
      <HeroHeading />
      <div className="comet-hero-wrap">
        <canvas id="comet-canvas" />
      </div>
      <div className="hero-body" style={{ willChange: 'transform' }}>
        <p className="hero-p2" id="hero-rotator-text" aria-live="polite" />
      </div>
    </section>
  );
}

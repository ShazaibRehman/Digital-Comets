import { expertisePhases } from './data';
import { ExpertiseIntro } from './expertise/ExpertiseIntro';
import { ExpertisePhaseCard } from './expertise/ExpertisePhaseCard';

export function ExpertiseSection() {
  return (
    <section className="services" id="services">
      <div className="services-title-wrapper">
        <h2 className="services-title">Expertise</h2>
      </div>

      <div className="expertise-layout">
        <div className="expertise-phases">
          <ExpertiseIntro />

          {expertisePhases.map((phase) => (
            <ExpertisePhaseCard phase={phase} key={phase.title} />
          ))}
        </div>

        <div className="neural-sticky">
          <canvas id="neural-canvas" />
        </div>
      </div>
    </section>
  );
}

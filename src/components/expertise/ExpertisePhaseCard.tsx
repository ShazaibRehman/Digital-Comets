import type { ExpertisePhase } from '../data';

type ExpertisePhaseCardProps = {
  phase: ExpertisePhase;
};

export function ExpertisePhaseCard({ phase }: ExpertisePhaseCardProps) {
  return (
    <div className="expertise-phase">
      <div className="phase-body">
        <h3 className="phase-title">
          <span className="phase-roman">{phase.roman}</span>
          {phase.title}
        </h3>
        <p className="phase-desc">{phase.description}</p>
        <ul className="phase-items">
          {phase.items.map((item) => (
            <li className="phase-item" key={item.title}>
              <span className="phase-item-title">{item.title}</span>
              <p className="phase-item-desc">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import type { ProjectItem } from '../data';

type ProjectOrbitProps = {
  projectItems: ProjectItem[];
};

export function ProjectOrbit({ projectItems }: ProjectOrbitProps) {
  return (
    <div id="orbital-stage">
      <svg id="orbit-ring-svg" width="0" height="0" aria-hidden="true">
        <circle id="orbit-ring-circle" cx="0" cy="0" r="0" />
      </svg>
      <div id="comet-target" />
      {projectItems.map((project, index) => (
        <div className="project-item" data-index={index} key={project.name}>
          {project.name}
          <span className="proj-count">({project.count})</span>
        </div>
      ))}
    </div>
  );
}

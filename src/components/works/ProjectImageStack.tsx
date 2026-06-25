import type { ProjectItem } from '../data';

type ProjectImageStackProps = {
  projectItems: ProjectItem[];
};

export function ProjectImageStack({ projectItems }: ProjectImageStackProps) {
  return (
    <div id="img-cursor-stack">
      {projectItems.map((project, index) => (
        <div className="stack-card" data-card={index} key={`${project.name}-image`}>
          <img src={project.image} alt="" />
        </div>
      ))}
    </div>
  );
}

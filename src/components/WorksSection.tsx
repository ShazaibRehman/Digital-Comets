import { projectItems } from './data';
import { HoverActionButton } from './works/HoverActionButton';
import { ProjectImageStack } from './works/ProjectImageStack';
import { ProjectOrbit } from './works/ProjectOrbit';

export function WorksSection() {
  return (
    <>
      <section className="works-wrapper" id="works">
        <div className="works-sticky-content">
          <div className="works-layout">
            <div className="works-header-container">
              <h2 className="works-title">WORKS</h2>
            </div>

            <ProjectOrbit projectItems={projectItems} />

            <ProjectImageStack projectItems={projectItems} />
          </div>
        </div>
      </section>

      <HoverActionButton id="case-study-btn" label="SEE CASE STUDY" />
      <HoverActionButton id="contact-explore-btn" label="LET'S EXPLORE" hidden />
    </>
  );
}

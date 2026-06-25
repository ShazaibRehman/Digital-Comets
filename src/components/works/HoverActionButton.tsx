import { ArrowIcon } from './ArrowIcon';

type HoverActionButtonProps = {
  id: string;
  label: string;
  hidden?: boolean;
};

export function HoverActionButton({ id, label, hidden = false }: HoverActionButtonProps) {
  return (
    <a
      href="#"
      className={id === 'case-study-btn' ? 'case-study-btn' : 'contact-explore-btn'}
      id={id}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <span>{label}</span>
      <div className="arrow-wrapper">
        <div className="arr-svg">
          <ArrowIcon />
        </div>
        <div className="arr-dots">
          <ArrowIcon />
        </div>
      </div>
    </a>
  );
}

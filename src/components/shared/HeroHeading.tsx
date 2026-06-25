type HeroHeadingProps = {
  className?: string;
};

export function HeroHeading({ className }: HeroHeadingProps) {
  const headingClassName = className ? `hero-heading ${className}` : 'hero-heading';

  return (
    <h1 className={headingClassName}>
      <span className="h-txt hero-heading-digital">DIGITAL</span>
      <span className="h-txt hero-heading-comets">COMETS</span>
    </h1>
  );
}

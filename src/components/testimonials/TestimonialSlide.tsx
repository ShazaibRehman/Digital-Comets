import type { Testimonial } from '../data';

type TestimonialSlideProps = {
  testimonial: Testimonial;
  index: number;
};

export function TestimonialSlide({ testimonial, index }: TestimonialSlideProps) {
  return (
    <article className={`testimonial-slide${index === 0 ? ' active' : ''}`} data-slide={index + 1}>
      <div>
        <div className="t-person">
          <span className="t-avatar">{testimonial.initials}</span>
          <span className="t-brand-badge">DC</span>
        </div>
        <p className="t-quote">{testimonial.quote}</p>
      </div>
      <div className="t-meta">
        <span className="t-author">{testimonial.author}</span>
        <p className="t-role">{testimonial.role}</p>
      </div>
    </article>
  );
}

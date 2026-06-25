type TestimonialNavProps = {
  total: number;
};

export function TestimonialNav({ total }: TestimonialNavProps) {
  return (
    <aside className="testimonials-side">
      <div className="t-count-wrap">
        <p className="t-count">
          <em id="t-current">1</em> OF <span id="t-total">{total}</span>
        </p>
      </div>
      <div className="t-nav">
        <button className="t-btn" id="t-prev" type="button" aria-label="Previous testimonial">
          <span className="t-btn-arrow">?</span>
          <span>Previous</span>
        </button>
        <button className="t-btn" id="t-next" type="button" aria-label="Next testimonial">
          <span>Next</span>
          <span className="t-btn-arrow">?</span>
        </button>
      </div>
    </aside>
  );
}

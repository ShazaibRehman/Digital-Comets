import { testimonials } from './data';
import { TestimonialNav } from './testimonials/TestimonialNav';
import { TestimonialSlide } from './testimonials/TestimonialSlide';

export function TestimonialsSection() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <h2 className="testimonials-title">TESTIMONIALS</h2>
        <p className="testimonials-subheading">Crafting experiences that leave lasting impressions.</p>
      </div>

      <div className="testimonials-shell">
        <div className="testimonials-stage">
          <div className="testimonials-card">
            <div className="testimonials-track" id="testimonials-track">
              {testimonials.map((testimonial, index) => (
                <TestimonialSlide testimonial={testimonial} index={index} key={testimonial.author} />
              ))}
            </div>
          </div>
        </div>

        <TestimonialNav total={testimonials.length} />
      </div>
    </section>
  );
}

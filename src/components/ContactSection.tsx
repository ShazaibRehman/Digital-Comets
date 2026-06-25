import { ContactEmailLink } from './contact/ContactEmailLink';
import { ContactRotator } from './contact/ContactRotator';

export function ContactSection() {
  return (
    <section className="contact-section contact-form-mode" id="contact">
      <ContactRotator />
      <h3 className="contact-form-heading">REACH US</h3>
      <ContactEmailLink />
    </section>
  );
}

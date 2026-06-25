export function ContactFormOverlay() {
  return (
    <div className="contact-form-overlay" id="contact-form-overlay" aria-hidden="true">
      <div
        className="contact-form-overlay-inner"
        id="contact-form-overlay-inner"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-form-modal-title"
      >
        <div className="contact-form-modal">
          <div className="contact-form-topbar">
            <p className="contact-form-kicker" id="contact-form-modal-title">
              Inquiry Form
            </p>
            <button className="contact-form-close" id="contact-form-close" type="button" aria-label="Close inquiry form">
              x
            </button>
          </div>
          <div className="contact-form-modal-body">
            <form className="contact-modal-form" action="#" method="post">
              <div className="contact-row">
                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-modal-name">
                    Full Name
                  </label>
                  <input className="contact-input" id="contact-modal-name" name="name" type="text" placeholder="Type Name" />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-modal-phone">
                    Phone Number
                  </label>
                  <input className="contact-input" id="contact-modal-phone" name="phone" type="tel" placeholder="Type Phone Number" />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-modal-email">
                    Email
                  </label>
                  <input className="contact-input" id="contact-modal-email" name="email" type="email" placeholder="Type Email" />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-modal-website">
                    Website
                  </label>
                  <input className="contact-input" id="contact-modal-website" name="website" type="url" placeholder="Type Website Name" />
                </div>
              </div>

              <div className="contact-row">
                <div className="contact-field">
                  <label className="contact-label" htmlFor="contact-modal-message">
                    Tell us more about your project:
                  </label>
                  <textarea className="contact-textarea" id="contact-modal-message" name="message" />
                </div>
              </div>

              <div className="contact-form-actions">
                <p className="contact-disclaimer">
                  By submitting contact information on this website, you are consenting to receive calls, SMS, and emails
                  from Digital Comets. You certify that you are the owner of the contact information provided.
                </p>
                <button className="contact-submit" type="submit">
                  Send A Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

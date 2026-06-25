export function ContactRotator() {
  return (
    <div className="contact-rotator-wrap" aria-live="polite">
      <div className="contact-rotator-row">
        <p className="contact-rotator-text" id="contact-rotator-text" />
      </div>
      <button className="contact-inquiry-btn" id="contact-inquiry-trigger" type="button">
        <span className="btn-label">Inquiry Form</span>
      </button>
    </div>
  );
}

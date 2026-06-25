export function FooterNewsletter() {
  return (
    <div className="footer-col-newsletter">
      <div className="footer-newsletter-content">
        <p className="footer-col-title-large footer-newsletter-title">/newsletter</p>
        <p className="footer-newsletter-copy">Sign Up for Our Latest News &amp; Case Studies</p>
        <form className="footer-newsletter-form" action="#" method="post">
          <input
            className="footer-newsletter-input"
            type="email"
            name="newsletter-email"
            placeholder="Your Email Address"
            aria-label="Email address for newsletter subscription"
          />
          <button className="footer-newsletter-btn" type="submit" aria-label="Subscribe">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </form>
      </div>
    </div>
  );
}

type FooterClockProps = {
  clockId?: string;
  clockClassName?: string;
};

export function FooterClock({ clockId, clockClassName }: FooterClockProps) {
  return (
    <div className="footer-clock-wrap footer-clock-wrap-small">
      <p className={clockClassName ?? 'footer-clock-time'} id={clockId} aria-live="polite">
        00:00:00
      </p>
      <p className="footer-clock-location">
        <span>New York, USA</span>
      </p>
    </div>
  );
}

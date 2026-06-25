export function FooterCube() {
  return (
    <div className="footer-logo-cube-wrap" aria-hidden="true">
      <div className="footer-logo-cube">
        {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
          <div className={`footer-logo-face ${face}`} key={face}>
            <img src="media/whitelogo.svg" alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function MenuToggle() {
  return (
    <button className="menu-toggle" id="menu-toggle">
      <div className="toggle-lines">
        <span className="line line-1" />
        <span className="line line-2" />
      </div>
      <div className="toggle-text">
        <span className="text-menu">MENU</span>
        <span className="text-close">CLOSE</span>
      </div>
    </button>
  );
}

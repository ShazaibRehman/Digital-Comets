function FilterDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', visibility: 'hidden' }} aria-hidden="true">
      <defs>
        <filter id="liquid-glass-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="concave-lens-filter" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.006" numOctaves="1" seed="43" result="lensMap" />
          <feGaussianBlur in="lensMap" stdDeviation="2.4" result="softLensMap" />
          <feDisplacementMap in="SourceGraphic" in2="softLensMap" scale="-12" xChannelSelector="R" yChannelSelector="G" result="concavePull" />
          <feGaussianBlur in="concavePull" stdDeviation="0.08" />
        </filter>
        <filter id="liquid-blue-prism-filter" x="-50%" y="-50%" width="220%" height="220%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.02" numOctaves="2" seed="17" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="36" xChannelSelector="R" yChannelSelector="G" result="distorted" />
          <feColorMatrix in="distorted" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="red" />
          <feOffset in="red" dx="-0.55" dy="0.18" result="redShift" />
          <feColorMatrix in="distorted" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="green" />
          <feColorMatrix in="distorted" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="blue" />
          <feOffset in="blue" dx="1.75" dy="-0.22" result="blueShift" />
          <feBlend in="redShift" in2="green" mode="screen" result="rgMix" />
          <feBlend in="rgMix" in2="blueShift" mode="screen" result="prismMix" />
        </filter>
      </defs>
    </svg>
  );
}

export function GlobalChrome() {
  return (
    <>
      <FilterDefs />
      <div id="cursor-lens" aria-hidden="true" />
      <div id="header-lens-bg" aria-hidden="true" />
      <div id="fs-menu-bottom-blur" aria-hidden="true" />
      <div id="section-nav-fade" aria-hidden="true" />
    </>
  );
}

/** iOS legt die Tastatur über die Seite, statt sie zu verkleinern. Deshalb misst die Werkstatt selbst, was zu sehen ist. */
const view = window.visualViewport;

function measure() {
  // Beim Hineinzoomen soll das Layout stehen bleiben
  if (!view || view.scale > 1.01) return;
  const { style } = document.documentElement;
  style.setProperty('--sicht', `${view.height}px`);
  style.setProperty('--sicht-oben', `${view.offsetTop}px`);
}

measure();
view?.addEventListener('resize', measure);
view?.addEventListener('scroll', measure);

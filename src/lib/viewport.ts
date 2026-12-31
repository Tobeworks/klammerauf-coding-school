/** iOS puts the keyboard on top of the page instead of shrinking it. So the workshop measures the visible area itself. */
const view = window.visualViewport;

function measure() {
  // The layout should stay put when zooming in
  if (!view || view.scale > 1.01) return;
  const { style } = document.documentElement;
  style.setProperty('--sicht', `${view.height}px`);
  style.setProperty('--sicht-oben', `${view.offsetTop}px`);
}

measure();
view?.addEventListener('resize', measure);
view?.addEventListener('scroll', measure);

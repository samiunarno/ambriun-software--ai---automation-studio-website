// Clone only existing, display-only labels. The semantic list stays accessible.
export function buildRails(root: HTMLElement) {
  const clean: (() => void)[] = [];
  function mount(source: HTMLElement, rows: HTMLElement[][]) {
    const rails = document.createElement('div');
    rails.setAttribute('aria-hidden', 'true');
    source.after(rails);
    rows.forEach((labels, i) => {
      if (!labels.length) return;
      const row = document.createElement('div');
      row.dataset.loop = i ? 'reverse' : 'forward';
      const track = document.createElement('div');
      const strip = document.createElement('div');
      rails.append(row);
      row.append(track);
      track.append(strip);
      // Duplicate complete sets so the seam is always outside the viewport.
      for (let repeat = 0; repeat < 12; repeat++) {
        for (const label of labels) {
          const span = document.createElement('span');
          span.append(...Array.from(label.childNodes, n => n.cloneNode(true)));
          strip.append(span);
        }
        if (strip.offsetWidth >= Math.max(1440, row.clientWidth)) break;
      }
      track.append(strip.cloneNode(true));
    });
    source.classList.add('sr-only');
    clean.push(() => { source.classList.remove('sr-only'); rails.remove(); });
  }
  const stack = root.querySelector<HTMLElement>('[data-tools]');
  if (stack) {
    const items = Array.from(stack.querySelectorAll<HTMLElement>('h3,li'));
    const cut = Math.ceil(items.length / 2);
    mount(stack, [items.slice(0, cut), items.slice(cut)]);
  }
  const logos = root.querySelector<HTMLElement>('[data-logos]');
  if (logos) mount(logos, [Array.from(logos.querySelectorAll('span'))]);
  return () => clean.forEach(stop => stop());
}

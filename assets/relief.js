/* Blocs 3D angulaires (dégradés chartreuse → menthe → cyan → bleu), sans flou ni arrondi. */
window.Relief = (function () {
  const G = [['#deff34', '#8cf97c'], ['#65f75f', '#12f0aa'], ['#45f4bc', '#33dfdf'], ['#01d3d8', '#02b7f1'], ['#02b7f1', '#2f7ff5']];
  let uid = 0;
  /**
   * heights : hauteurs relatives (0..1) ; opts : {w, d, gap, rise, H, base, grow, colors}
   * Renvoie le SVG ; chaque barre porte data-i pour être animée ensuite (set()).
   */
  function svg(heights, o = {}) {
    const id = 'rl' + (++uid);
    const w = o.w ?? 92, d = o.d ?? 56, gap = o.gap ?? 128, rise = o.rise ?? 38, H = o.H ?? 520, pad = 8;
    const n = heights.length;
    const W = pad * 2 + (n - 1) * gap + w + d;
    const top = H + d * .6 + (n - 1) * rise + pad * 2;
    const defs = G.map((g, i) => `<linearGradient id="${id}f${i}" x1="0" x2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>`).join('');
    let bars = '';
    heights.forEach((v, i) => {
      const gi = o.colors ? o.colors[i] : Math.min(G.length - 1, Math.round(i * (G.length - 1) / Math.max(1, n - 1)));
      const x = pad + i * gap, y = top - pad - (n - 1 - i) * 0 - i * rise, h = Math.max(6, v * H);
      const yb = top - pad - i * rise;
      const f = `url(#${id}f${gi})`;
      const front = `${x},${yb} ${x + w},${yb} ${x + w},${yb - h} ${x},${yb - h}`;
      const side = `${x + w},${yb} ${x + w + d},${yb - d * .6} ${x + w + d},${yb - h - d * .6} ${x + w},${yb - h}`;
      const cap = `${x},${yb - h} ${x + w},${yb - h} ${x + w + d},${yb - h - d * .6} ${x + d},${yb - h - d * .6}`;
      bars += `<g class="bar" data-i="${i}" style="transform-origin:${x}px ${yb}px;animation-delay:${(o.delay ?? 0) + i * .11}s"><polygon points="${side}" fill="${f}" style="filter:brightness(.8)"/><polygon points="${front}" fill="${f}"/><polygon points="${cap}" fill="${f}" style="filter:brightness(1.15) saturate(.9)"/></g>`;
      void y;
    });
    return `<svg class="relief${o.grow === false ? '' : ' grow'}" viewBox="0 0 ${W} ${top}" aria-hidden="true" focusable="false"><defs>${defs}</defs>${bars}</svg>`;
  }
  /** Ajuste chaque barre à une échelle 0..1 (défilement). */
  function set(root, scales) {
    root.querySelectorAll('.bar').forEach((b, i) => { b.style.animation = 'none'; b.style.transform = `scaleY(${Math.max(.02, scales[i] ?? 1)})`; });
  }
  return { svg, set };
})();

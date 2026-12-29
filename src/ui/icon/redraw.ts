const ways: Record<string, readonly [number, number]> = { page: [11, 0], elsewhere: [9, -9] };

/** Draws the lines of an icon again. An arrow leaves the way it points, and comes back. */
export function redraw(svg: SVGElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (svg.getAnimations({ subtree: true }).length > 0) return;

  const way = ways[svg.dataset.leads ?? ''];
  if (way) {
    const [x, y] = way;
    svg.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0, offset: 0.4 },
        { transform: `translate(${-x}px, ${-y}px)`, opacity: 0, offset: 0.41 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 520, easing: 'ease-in-out' },
    );
    return;
  }

  [...svg.children].forEach((line, index) => {
    line.animate(
      [
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDasharray: 1, strokeDashoffset: 0 },
      ],
      {
        duration: 760,
        delay: index * 80,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'backwards',
      },
    );
  });
}

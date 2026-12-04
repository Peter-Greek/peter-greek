// Approved PG mark: a regular P beside the square-corner meander G.
// The black P is slightly heavier. The G's inward stem and broad terminal
// reproduce the user's edited reference in clean, overlapping vector shapes.
export function monogram(t, x = 0, y = 0, scale = 1) {
  const color = t.logo || t.ink;
  const black = color.toLowerCase() === '#101010';
  const p = black ? '<path d="M32 242V46H100L136 82V120L100 156H32" stroke-width="34"/>' : '<path d="M32 244V44H100L136 80V120L100 156H32"/>';
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="30" stroke-linecap="square" stroke-linejoin="miter">${p}<path d="M296 104H340V44H188V244H340V148H252V200H296V188"/><path d="M201 44H219V244H201ZM258 78H355V119H258Z" fill="${color}" stroke="none"/></g>`;
}

export function logoSvg(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="372" height="288" viewBox="0 0 372 288" role="img" aria-label="Peter Greek PG monogram"><title>Peter Greek — PG monogram with a Greek-key G</title>${monogram(t)}</svg>\n`;
}

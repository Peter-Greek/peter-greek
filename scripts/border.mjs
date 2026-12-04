// A continuous rectilinear meander, mirrored at the lower edge.
// The desktop hero uses the exact dimensions approved in banner draft v9.
export function meanderBorders(width, height, color, compact = false) {
  const scale = compact ? .8 : 1;
  const cells = Math.round((width - 40) / 40);
  const step = (width - 40) / cells;
  let key = `M20 ${34 * scale}`;
  for (let i = 0; i < cells; i++) {
    const x = 20 + i * step;
    key += `V${14 * scale}H${x + step * .6}V${24 * scale}H${x + step * .2}V${34 * scale}H${x + step}`;
  }
  const row = `<path d="${key}" stroke-width="${4 * scale}"/><path d="M20 ${7 * scale}H${width - 20}M20 ${41 * scale}H${width - 20}" stroke-width="${1.5 * scale}"/>`;
  return `<g fill="none" stroke="${color}" stroke-linecap="square" stroke-linejoin="miter">${row}<g transform="translate(0 ${height}) scale(1 -1)">${row}</g></g>`;
}

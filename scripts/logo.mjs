// PG is drawn on a shared 8-unit grid. The inward turn of the G echoes
// a Greek key; square terminals and chamfered corners keep it legible small.
export function monogram(t, x = 0, y = 0, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke-width="24" stroke-linecap="square" stroke-linejoin="miter"><path d="M32 212V44H96L120 68V108L96 132H32" stroke="${t.ink}"/><path d="M232 68L208 44H180L156 68V188L180 212H232V136H196V168" stroke="${t.mint}"/></g>`;
}

export function logoSvg(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="Peter Greek PG monogram"><title>Peter Greek — PG monogram with a Greek-key G</title>${monogram(t)}</svg>\n`;
}

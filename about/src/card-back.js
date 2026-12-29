// Punggung kartu: ornamen garis buatan sendiri dari benda sehari-hari DKV.
const CORNER = '<path d="M22 60V34a12 12 0 0 1 12-12h26M22 74a52 52 0 0 0 52-52M22 92a70 70 0 0 0 70-70"/><circle cx="34" cy="34" r="4.5"/>'

const MOTIF = [
  // pena dan kurva
  '<path d="M150 92l15 34-15 20-15-20zM150 92v32"/><circle cx="150" cy="127" r="3.5"/><path d="M96 142c18-34 34-46 54-50 20 4 36 16 54 50"/><path d="M91 137h10v10H91zM199 137h10v10h-10z"/>',
  // bingkai film dan tombol putar
  '<path d="M102 92h96v54h-96zM102 104h96M102 134h96M116 92v12M130 92v12M144 92v12M158 92v12M172 92v12M186 92v12M116 134v12M130 134v12M144 134v12M158 134v12M172 134v12M186 134v12"/><path d="M144 111l14 8-14 8z" fill="#fff"/>',
  // jendela peramban dan kurung kode
  '<path d="M100 92h100v54H100zM100 104h100"/><circle cx="107" cy="98" r="2"/><circle cx="114" cy="98" r="2"/><path d="M138 114l-12 11 12 11M162 114l12 11-12 11M154 111l-8 28"/>',
  // papan tulis dan penggaris
  '<path d="M104 90h92v46h-92zM118 146l8-10M182 146l-8-10M116 104h40M116 114h56M116 124h28"/><path d="M168 126h20" stroke-width="4"/>'
]

export function cardBack(i) {
  const rays = Array.from({ length: 24 }, (_, k) => {
    const a = (k / 24) * Math.PI * 2
    const long = k % 2 ? 92 : 104
    return `M${(150 + Math.cos(a) * 66).toFixed(1)} ${(210 + Math.sin(a) * 66).toFixed(1)}L${(150 + Math.cos(a) * long).toFixed(1)} ${(210 + Math.sin(a) * long).toFixed(1)}`
  }).join('')
  const side = Array.from({ length: 11 }, (_, k) => `M30 ${130 + k * 16}h${k % 5 ? 6 : 12}M270 ${130 + k * 16}h-${k % 5 ? 6 : 12}`).join('')
  const half = `<g>${MOTIF[i]}</g>`
  return `<svg viewBox="0 0 300 420" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
<rect x="12" y="12" width="276" height="396" rx="9"/><rect x="18" y="18" width="264" height="384" rx="6" stroke-width=".9"/>
${CORNER}<g transform="matrix(-1 0 0 1 300 0)">${CORNER}</g><g transform="matrix(1 0 0 -1 0 420)">${CORNER}</g><g transform="matrix(-1 0 0 -1 300 420)">${CORNER}</g>
<g transform="translate(0 -46)">${half}</g><g transform="rotate(180 150 210) translate(0 -46)">${half}</g>
<path d="${side}" stroke-width="1.1"/>
<path d="M150 96L264 210 150 324 36 210zM150 110L250 210 150 310 50 210z"/><path d="M36 210l24-22v44zM264 210l-24-22v44z" fill="#fff"/>
<path d="${rays}" stroke-width="1.1"/><circle cx="150" cy="210" r="60"/><circle cx="150" cy="210" r="54" stroke-width=".9"/>
<image href="/about/assets/tanda.webp?v=20261230b" x="119" y="184" width="62" height="52"/></svg>`
}

// Layout engine for the Semester 2 royal-blue decks (1920 × 1080, 16:9).
// Every measurement mirrors the Semester 1 Canva exports (1440 × 810) scaled by 4/3.
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { ROOT } from './browser.mjs'
import { icon } from './icons.mjs'
import { esc, star, sparkle } from './svg.mjs'

export const COURSE = 'Pengolahan Audio dan Video Editing'
export const TEACHER = 'Adrian Ali Muthi'
const BLUE = '#173BF0'
const COVER_INK = '#243DFF' // ink of the Semester 1 covers
const RED = '#E53935'
const CANVAS = '#F3F4F6'

// ---------- text helpers ----------
// Rich body text: **bold**, !!red!!, __white-on-blue chip__, line breaks with \n.
export function rich(s) {
  return esc(s)
    .replace(/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/g, '<span class="nw">$&</span>') // never break J-Cut, Close-Up…
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/!!(.+?)!!/g, '<span class="red">$1</span>')
    .replace(/__(.+?)__/g, '<span class="chip">$1</span>')
    .replace(/`(.+?)`/g, '<span class="mono">$1</span>')
    .replace(/\n/g, '<br>')
}
// Display titles: ^X turns X into an ornate Pinyon Script capital.
export function title(s) {
  return esc(s)
    .replace(/\^([A-Za-z])/g, (_, c) => `<span class="sc">${c}</span>`)
    .replace(/–/g, '<span class="nd">–</span>')
}
// Semester 1 cover lettering: every letter sits on its own height.
const WAVES = [
  [0, -0.07, -0.13, -0.2, -0.13, -0.22, -0.15, -0.24],
  [0, 0.13, 0.03, -0.06, 0.07, -0.02, 0.1, 0],
]
const wave = (word, k) =>
  [...word]
    .map((ch, i) => `<span class="lt" style="top:${WAVES[k % 2][i % 8]}em">${esc(ch)}</span>`)
    .join('')
const plain = (s) => String(s).replace(/\^/g, '').replace(/\*\*|!!|__|`/g, '')
export const plainText = plain

const list = (items, cls = '') => `<ul class="bul ${cls}">${items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`

// ---------- assets ----------
async function b64(path, mime) {
  return `data:${mime};base64,${(await readFile(path)).toString('base64')}`
}
export async function loadAssets() {
  const font = (f) => b64(ROOT + f, f.endsWith('ttf') ? 'font/ttf' : 'font/woff2')
  return {
    fonts: {
      pinyon: await font('assets/pdf-engine/fonts/PinyonScript-400.woff2'),
      gilda: await font('assets/pdf-engine/fonts/GildaDisplay-400.woff2'),
      smythe: await font('assets/pdf-engine/fonts/Smythe-400.woff2'),
      play5: await font('assets/pdf-engine/fonts/PlayfairDisplay-500.woff2'),
      play6: await font('assets/pdf-engine/fonts/PlayfairDisplay-600.woff2'),
      inter: await font('assets/fonts/Inter-Variable.ttf'),
    },
    frames: {
      a: await b64(ROOT + 'assets/pdf-engine/frame-a.png', 'image/png'),
      b: await b64(ROOT + 'assets/pdf-engine/frame-b.png', 'image/png'),
      c: await b64(ROOT + 'assets/pdf-engine/frame-c.png', 'image/png'),
    },
  }
}
export async function coverArt(id, fallbackSvg) {
  const png = `${ROOT}assets/pdf-covers/${id}.png`
  if (existsSync(png)) return { custom: true, html: `<img class="art-img" src="${await b64(png, 'image/png')}" alt="">` }
  return { custom: false, html: fallbackSvg }
}

// ---------- CSS ----------
export function css({ fonts }) {
  return `
@font-face{font-family:'Pinyon Script';src:url(${fonts.pinyon}) format('woff2');font-display:block}
@font-face{font-family:'Gilda Display';src:url(${fonts.gilda}) format('woff2');font-display:block}
@font-face{font-family:'Smythe';src:url(${fonts.smythe}) format('woff2');font-display:block}
@font-face{font-family:'Playfair Display';font-weight:500;src:url(${fonts.play5}) format('woff2');font-display:block}
@font-face{font-family:'Playfair Display';font-weight:600;src:url(${fonts.play6}) format('woff2');font-display:block}
@font-face{font-family:'Inter';font-weight:100 900;src:url(${fonts.inter}) format('truetype');font-display:block}
@page{size:1920px 1080px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:${CANVAS}}
body{-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
.slide{width:1920px;height:1080px;position:relative;overflow:hidden;background:${CANVAS};color:${BLUE};font-family:Inter,sans-serif;break-after:page;page-break-after:always}
.slide:last-child{break-after:auto;page-break-after:auto}
.frame{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:0}
.slide>*:not(.frame){z-index:1}
.abs{position:absolute}
b{font-weight:700}
.red{color:${RED}}
.nw{white-space:nowrap}
.chip{display:inline-block;background:${BLUE};color:#fff;border-radius:8px;padding:0 10px;font-weight:700}

/* display titles */
.ttl{position:absolute;font-family:'Gilda Display',serif;font-weight:400;line-height:1;white-space:nowrap;color:${BLUE};letter-spacing:-.004em;font-kerning:normal}
.ttl .sc{font-family:'Pinyon Script',cursive;font-size:1.86em;line-height:0;letter-spacing:0;position:relative;top:.012em}
.A .ttl{left:47px;top:219px;font-size:134px}
.A .ttl2{position:absolute;left:113px;top:335px;font-family:'Gilda Display',serif;font-size:110px;line-height:1;white-space:nowrap;color:${BLUE}}
.A .ttl2 .sc{font-size:1.6em}
.A .lead{position:absolute;left:55px;top:390px;width:1560px;font-size:36px;line-height:1.3;font-weight:500}
.B .ttl{left:108px;top:117px;font-size:127px}
.B .ttl .sc{font-size:1.66em}
.B .sub{position:absolute;left:112px;top:255px;width:1680px;font-size:29px;line-height:1.2;font-weight:500;letter-spacing:.005em;white-space:nowrap}
.B .meet{position:absolute;right:104px;top:66px;font-size:19px;font-weight:700;letter-spacing:.02em;text-transform:uppercase}
.foot{position:absolute;left:149px;top:986px;font-family:'Gilda Display',serif;font-size:42px;line-height:1;-webkit-text-stroke:.35px ${BLUE};white-space:nowrap}
.box{position:absolute;left:104px;top:301px;width:1712px;height:622px}

/* bullets */
.bul{list-style:none}
.bul li{position:relative;padding-left:1.05em}
.bul li::before{content:'';position:absolute;left:.22em;top:.62em;width:.3em;height:.3em;border-radius:50%;background:currentColor}
.bul.thin li::before{width:.2em;height:.2em;top:.66em}

/* concept (Frame A) */
.concept .bul{font-size:40px;line-height:1.42;text-align:justify;text-align-last:left}
.concept .bul li{padding-left:35px}
.concept .bul li::before{left:2px;top:.56em;width:11px;height:11px}
.nd{font-family:'Playfair Display',serif;font-weight:500}
.concept .aside{position:absolute;left:1400px;top:410px;width:400px}

/* cards (Frame A) */
.cards{position:absolute;left:99px;top:540px;width:1516px;height:324px;display:grid;gap:26px}
.card{background:#fff;border-radius:18px;padding:26px 28px;color:${BLUE};overflow:hidden;position:relative}
.card.blue{background:${BLUE};color:#fff}
.card .ico{display:block;width:66px;height:66px;margin-bottom:14px}
.card .ico svg{width:100%;height:100%}
.card.ib .ico{width:58px;height:58px}
.card h4{font-size:36px;line-height:1.15;font-weight:700;letter-spacing:-.01em;margin-bottom:12px}
.card p,.card .cx{font-size:26px;line-height:1.42;font-weight:400}
.card .tag{display:inline-block;font-size:17px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;padding:5px 12px;border-radius:7px;background:${RED};color:#fff;margin-bottom:16px}
.card.blue .tag{background:#fff;color:${BLUE}}
.card .num{position:absolute;right:26px;top:20px;font-family:'Gilda Display',serif;font-size:64px;line-height:1;opacity:.25}
.cards.c5{left:160px;top:466px;width:1536px;height:560px;grid-template-columns:repeat(6,1fr);grid-template-rows:1fr 1fr;gap:26px}
.cards.c5 .card:nth-child(-n+3){grid-column:span 2}
.cards.c5 .card:nth-child(4){grid-column:2/span 2}
.cards.c5 .card:nth-child(5){grid-column:4/span 2}
.cards.c5 .card{padding:22px 28px}
.cards.c5 .card h4{font-size:33px;margin-bottom:8px}
.cards.c5 .card p{font-size:27px;line-height:1.36}
.cards.c5 .card .ico{width:58px;height:58px;margin-bottom:8px}
.cards.c4{grid-template-columns:repeat(4,1fr);left:99px;width:1600px;top:520px;height:380px}
.cards.c4 .card h4{font-size:34px}
.cards.c4 .card p{font-size:28px;line-height:1.38}
.cards.c3 .card h4{font-size:38px}
.cards.c3 .card p{font-size:29px;line-height:1.38}
.cards.c3{height:350px}

/* versus (Frame A) */
.versus{position:absolute;left:151px;top:470px;width:1457px;height:500px;display:grid;grid-template-columns:1fr 1fr;gap:39px}
.versus .card{padding:42px 30px 30px 18px;border-radius:20px}
.versus h4{font-size:40px;margin-bottom:44px}
.versus .card:first-child h4{color:${RED}}
.versus .bul{font-size:32px;line-height:1.43;margin-left:40px}
.versus .bul li{padding-left:22px}
.versus .bul li::before{left:0;top:.6em;width:8px;height:8px}
.versus .card:first-child .bul b{color:${BLUE}}

/* brief (Frame A) */
.brief .ttl{top:195px}
.brief.compact .ttl2{top:322px;font-size:76px}
.brief.compact .tbl{top:418px;height:630px}
.brief.compact .tbl .th{height:74px}
.tbl{position:absolute;left:104px;top:458px;width:1660px;height:586px;background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.tbl .th{background:${BLUE};color:#fff;display:grid;grid-template-columns:372px 1fr;padding:0 42px;height:92px;align-items:center;font-size:29px;font-weight:700;flex:none}
.tbl .rows{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:space-evenly;padding:10px 42px 14px}
.tbl .tr{display:grid;grid-template-columns:372px 1fr;align-items:baseline;gap:0}
.tbl .td1{font-size:28px;font-weight:700;color:#0B1020;letter-spacing:-.01em}
.tbl .td2{font-size:25px;line-height:1.38;color:#111827}
.tbl .td2 b{color:${BLUE}}
.tbl .mono{font-family:'SF Mono',Menlo,Consolas,monospace;font-size:.95em;font-weight:700;color:${BLUE};background:#EEF1FE;padding:2px 10px;border-radius:6px}

/* practice (Frame B) */
.pr .card{border-radius:18px;padding:30px 36px}
.pr .card h4{font-size:33px;margin-bottom:14px}
.pr .card h4.red{color:${RED}}
.pr .card .bul{font-size:27px;line-height:1.42}
.pr .card .bul li+li{margin-top:8px}
.pr .card p{font-size:27px;line-height:1.42}
.panel{background:#fff;border-radius:18px;overflow:hidden;position:relative}
.panel svg{display:block}
.split{display:grid;gap:26px;height:100%}
.split .col{display:grid;gap:26px;min-height:0}
.split .card{min-height:0}
.stack{display:grid;gap:26px;height:100%}
.stack .row{display:grid;gap:26px;min-height:0}
.grid4{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:23px;height:100%}
.grid4 .card{padding:30px 36px}
.grid4 .card .ico{position:absolute;right:34px;top:30px;width:84px;height:62px;margin:0}
.grid4 .card h4{font-size:33px;padding-right:100px}
.colwrap{display:flex;flex-direction:column;gap:22px;height:100%}
.colwrap .cols{flex:1;min-height:0;height:auto}
.cfoot{flex:none;background:#fff;color:${BLUE};border-radius:18px;padding:22px 34px 22px 30px;font-size:28px;line-height:1.35;border-left:10px solid ${RED}}
.cols{display:grid;gap:20px;height:100%}
.cols .card{padding:22px 24px;display:flex;flex-direction:column}
.cols .card .mini{height:170px;border:3px solid currentColor;border-radius:4px;margin-bottom:22px;background:#EEF1FE;flex:none}
.cols .card.blue .mini{background:${BLUE}}
.cols .card h4{font-size:33px;margin-bottom:2px}
.cols .card .code{font-size:25px;font-weight:700;color:${RED};margin-bottom:12px}
.cols .card.blue .code{color:#fff;opacity:.85}
.cols .card hr{border:0;border-top:2px solid currentColor;opacity:.2;margin:0 0 14px}
.cols .card p{font-size:27px;line-height:1.38}
.twin{display:grid;grid-template-columns:1fr 1fr;gap:26px;height:100%}
.twin .card{display:flex;flex-direction:column}
.twin .card .vis{flex:1;min-height:0;margin-top:18px;border-top:2px solid currentColor;padding-top:18px}
.twin .card.blue .vis{border-color:rgba(255,255,255,.35)}

/* cover & closing (Frame C) */
.tagtr{position:absolute;right:83px;top:54px;font-family:'Playfair Display',serif;font-weight:500;font-size:43px;letter-spacing:-.005em;white-space:nowrap}
.credit{position:absolute;left:89px;top:905px;font-family:'Playfair Display',serif;font-weight:500;font-size:42px;line-height:1.38;white-space:nowrap}
.smy{position:absolute;font-family:'Smythe',serif;line-height:.86;white-space:nowrap;letter-spacing:.005em}
.smy .lt{position:relative}
.cover{color:${COVER_INK}}
.cover .ttl{color:${COVER_INK};-webkit-text-stroke:1px ${COVER_INK}}
.cover .pillm{border-color:${COVER_INK};border-width:4px;font-size:44px;letter-spacing:.035em;padding:2px 30px 12px;background:none}
.pillm{position:absolute;border:2.5px solid ${BLUE};border-radius:999px;font-family:'Playfair Display',serif;font-weight:600;font-size:35px;line-height:1;padding:9px 30px 13px;white-space:nowrap;letter-spacing:.01em;background:${CANVAS}}
.cover .ttl{font-size:158px}
.cover .ttl .sc,.closing .ttl .sc{font-size:1.88em}
.art{position:absolute}
.art svg,.art .art-img{width:100%;height:100%;display:block;object-fit:contain}
.orn{position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none}
.closing .ttl{font-size:176px}
.quote{position:absolute;left:470px;top:714px;width:980px;text-align:center;font-family:'Playfair Display',serif;font-weight:500;font-size:41px;line-height:1.4}
.closing .foot2{position:absolute;left:77px;top:966px;font-family:'Playfair Display',serif;font-weight:500;font-size:42px;white-space:nowrap}
`
}

// ---------- slide renderers ----------
const frame = (assets, k) => `<img class="frame" src="${assets.frames[k]}" alt="">`
const meetLabel = (deck) => `Pertemuan ${deck.n} • Semester 2`

function bChrome(deck, s) {
  return `<div class="meet">${esc(meetLabel(deck))}</div>
<div class="ttl" data-fitw="1390">${title(s.title)}</div>
${s.subtitle ? `<div class="sub" data-fitw="1700">${rich(s.subtitle)}</div>` : ''}
<div class="foot">${COURSE}</div>`
}

function cardHtml(c, extra = '') {
  return `<div class="card ${c.tone === 'blue' ? 'blue' : ''} ${extra}" data-fit>
${c.tag ? `<span class="tag">${esc(c.tag)}</span>` : ''}${c.icon ? icon(c.icon) : ''}${c.num ? `<span class="num">${esc(c.num)}</span>` : ''}
${c.title ? `<h4 class="${c.red ? 'red' : ''}">${rich(c.title)}</h4>` : ''}
${c.text ? `<p>${rich(c.text)}</p>` : ''}${c.bullets ? list(c.bullets, 'thin') : ''}${c.html || ''}</div>`
}

const R = {
  cover(deck, s, assets) {
    const c = deck.cover
    const words = c.words
      .map((w, i) => `<div class="smy" style="left:${w.x}px;top:${w.y}px;font-size:${w.size}px" data-fitw="${w.max || 760}">${wave(w.text, i)}</div>`)
      .join('')
    const orn = `<svg class="orn" viewBox="0 0 1920 1080">${star(c.star1?.[0] ?? 470, c.star1?.[1] ?? 640, 205, 62, 12, { sw: 4 })}${star(c.star2?.[0] ?? 1500, c.star2?.[1] ?? 640, 140, 44, 12, { sw: 4 })}
${(c.sparkles || [[318, 478, 22], [1500, 330, 26], [1560, 392, 13], [1335, 455, 16], [262, 840, 14]]).map(([x, y, r]) => sparkle(x, y, r)).join('')}</svg>`
    return `<section class="slide cover C">${frame(assets, 'c')}${orn}
<div class="tagtr">${esc(c.tag)}</div>
<div class="art" style="left:${c.art.x}px;top:${c.art.y}px;width:${c.art.w}px;height:${c.art.h}px">${s.art}</div>
${words}
<div class="pillm" style="left:${c.pill?.[0] ?? 420}px;top:${c.pill?.[1] ?? 343}px">pertemuan ${deck.n}</div>
<div class="ttl" style="${c.script.right !== undefined ? `right:${c.script.right}px` : `left:${c.script.x}px`};top:${c.script.y}px;font-size:${c.script.size || 150}px" data-fitw="${c.script.max || 760}">${title(c.script.text)}</div>
<div class="credit">${COURSE}<br>${TEACHER}</div></section>`
  },
  concept(deck, s, assets) {
    return `<section class="slide A concept ${s.lead ? 'lead' : ''}">${frame(assets, 'a')}
<div class="ttl" data-fitw="1560">${title(s.title)}</div>
${s.lead ? `<div class="lead" data-fitw="1600">${rich(s.lead)}</div>` : ''}
<div class="abs" style="left:88px;top:${s.lead ? 462 : 385}px;width:${s.aside ? 1250 : 1272}px;height:${s.lead ? 340 : 418}px" data-fit>${list(s.bullets)}</div>
${s.aside ? `<div class="aside">${s.aside}</div>` : ''}</section>`
  },
  cards(deck, s, assets) {
    const n = s.cards.length
    const cls = n === 5 ? 'c5' : n === 4 ? 'c4' : n === 3 ? 'c3' : ''
    const cols = n === 5 ? '' : `grid-template-columns:repeat(${n},1fr)`
    const alt = s.alt ?? n === 5
    return `<section class="slide A">${frame(assets, 'a')}
<div class="ttl" data-fitw="1560">${title(s.title)}</div>
${s.lead ? `<div class="lead" data-fitw="1640">${rich(s.lead)}</div>` : ''}
<div class="cards ${cls}" style="${cols};${s.top ? `top:${s.top}px;` : ''}${s.height ? `height:${s.height}px;` : ''}">${s.cards
      .map((c, i) => cardHtml({ ...c, tone: c.tone || (alt && i % 2 ? 'blue' : 'white') }))
      .join('')}</div></section>`
  },
  versus(deck, s, assets) {
    return `<section class="slide A">${frame(assets, 'a')}
<div class="ttl" data-fitw="1560">${title(s.title)}</div>
${s.lead ? `<div class="lead" style="top:356px" data-fitw="1640">${rich(s.lead)}</div>` : ''}
<div class="versus" style="${s.lead ? 'top:452px;height:560px' : ''}">
${cardHtml({ title: s.left.title, bullets: s.left.bullets })}
${cardHtml({ title: s.right.title, bullets: s.right.bullets, tone: 'blue' })}</div></section>`
  },
  practice(deck, s, assets) {
    let inner = ''
    const panel = (html, style = '') => `<div class="panel" style="${style}">${html}</div>`
    if (s.layout === 'split' || s.layout === 'split-r') {
      const col = `<div class="col" style="grid-template-rows:${s.rows || s.cards.map(() => '1fr').join(' ')}">${s.cards.map((c) => cardHtml(c)).join('')}</div>`
      const vis = panel(s.visual)
      const cols = s.ratio || '925px 1fr'
      inner = `<div class="split" style="grid-template-columns:${s.layout === 'split' ? cols : cols.split(' ').reverse().join(' ')}">${s.layout === 'split' ? col + vis : vis + col}</div>`
    } else if (s.layout === 'stack') {
      inner = `<div class="stack" style="grid-template-rows:${s.visualHeight || 366}px 1fr">${panel(s.visual)}<div class="row" style="grid-template-columns:${s.cols || s.cards.map(() => '1fr').join(' ')}">${s.cards.map((c) => cardHtml(c)).join('')}</div></div>`
    } else if (s.layout === 'grid4') {
      inner = `<div class="grid4">${s.cards.map((c, i) => cardHtml({ ...c, tone: c.tone || ([1, 2].includes(i) ? 'blue' : 'white') })).join('')}</div>`
    } else if (s.layout === 'cols') {
      inner = `${s.footer ? '<div class="colwrap">' : ''}<div class="cols" style="grid-template-columns:repeat(${s.cards.length},1fr)">${s.cards
        .map(
          (c, i) => `<div class="card ${c.tone === 'blue' || (!c.tone && i % 2) ? 'blue' : ''}" data-fit>${c.mini ? `<div class="mini">${c.mini}</div>` : ''}<h4>${rich(c.title)}</h4>${c.code ? `<div class="code">${esc(c.code)}</div>` : ''}<hr><p>${rich(c.text)}</p></div>`,
        )
        .join('')}</div>${s.footer ? `<div class="cfoot" data-fit>${rich(s.footer)}</div></div>` : ''}`
    } else if (s.layout === 'twin') {
      inner = `<div class="twin">${s.cards
        .map(
          (c, i) => `<div class="card ${c.tone === 'blue' || (!c.tone && i) ? 'blue' : ''}"><div data-fit style="flex:none">${c.title ? `<h4 class="${c.red ? 'red' : ''}">${rich(c.title)}</h4>` : ''}${c.bullets ? list(c.bullets, 'thin') : ''}${c.text ? `<p>${rich(c.text)}</p>` : ''}</div><div class="vis">${c.visual || ''}</div></div>`,
        )
        .join('')}</div>`
    } else if (s.layout === 'full') {
      inner = panel(s.visual, 'height:100%')
    }
    return `<section class="slide B pr">${frame(assets, 'b')}${bChrome(deck, s)}<div class="box">${inner}</div></section>`
  },
  brief(deck, s, assets) {
    const long = s.rows.reduce((n, [, v]) => n + String(v).length, 0) > 820
    return `<section class="slide A brief${long ? ' compact' : ''}">${frame(assets, 'a')}
<div class="ttl" data-fitw="1560">${title(s.title)}</div>
<div class="ttl2" data-fitw="1600">${title(s.line2)}</div>
<div class="tbl"><div class="th"><span>Komponen Tugas</span><span>Rincian Pengerjaan</span></div>
<div class="rows" data-fit>${s.rows.map(([k, v], i) => `<div class="tr"><div class="td1">${i + 1}. ${esc(k)}</div><div class="td2">${rich(v)}</div></div>`).join('')}</div></div></section>`
  },
  closing(deck, s, assets) {
    const c = deck.cover
    return `<section class="slide closing C">${frame(assets, 'c')}
<div class="tagtr">${esc(c.tag)}</div>
<div class="ttl" style="left:${s.x1 ?? 322}px;top:${s.y1 ?? 342}px" data-fitw="1300">${title(s.line1)}</div>
<div class="ttl" style="left:${s.x2 ?? 740}px;top:${s.y2 ?? 507}px" data-fitw="1100">${title(s.line2 || 'Like a Pro')}</div>
<div class="quote" data-fit style="height:215px">${rich(s.quote)}</div>
<div class="foot2">${COURSE}</div></section>`
  },
}

export function renderSlide(deck, slide, assets) {
  const fn = R[slide.type]
  if (!fn) throw new Error(`Tipe slide tidak dikenal: ${slide.type}`)
  return fn(deck, slide, assets)
}

export function renderDeck(deck, assets) {
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>${esc(deck.id)}</title><style>${css(assets)}</style></head><body>
${deck.slides.map((s) => renderSlide(deck, s, assets)).join('\n')}
</body></html>`
}

// Runs inside the page: shrink text that does not fit, then report anything still clipped.
export function fitAndAudit() {
  // Band kerning for Pinyon capitals: rasterise each swash capital and measure its ink only
  // inside the serif x-height band, so the next serif letter tucks under the swash like the
  // S1 Canva titles ("Apa", "Pra", "Ukuran") instead of keeping clear of the top flourish.
  const cache = {}
  const glyph = (ch, size, serif, tall) => {
    const k = ch + size + '/' + serif + (tall ? 'T' : '')
    if (cache[k]) return cache[k]
    const W = Math.ceil(size * 3), H = Math.ceil(size * 2.4), ox = Math.ceil(size), by = Math.ceil(size * 1.5)
    const ctx = new OffscreenCanvas(W, H).getContext('2d', { willReadFrequently: true })
    ctx.font = `${size}px "Pinyon Script"`
    ctx.fillText(ch, ox, by)
    const d = ctx.getImageData(0, 0, W, H).data
    const top = by - (tall ? 0.74 : 0.5) * serif, bot = by - 0.03 * serif
    let bandL = Infinity, bandR = -Infinity, inkL = Infinity
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (d[(y * W + x) * 4 + 3] > 70) {
          if (x < inkL) inkL = x
          if (y >= top && y <= bot) {
            if (x < bandL) bandL = x
            if (x > bandR) bandR = x
          }
        }
    ctx.font = `${serif}px "Gilda Display"`
    const space = ctx.measureText(' ').width
    ctx.font = `${size}px "Pinyon Script"`
    return (cache[k] = { bandL: bandL - ox, bandR: bandR - ox, inkL: inkL - ox, adv: ctx.measureText(ch).width, space })
  }
  for (const sc of document.querySelectorAll('.sc')) {
    const size = parseFloat(getComputedStyle(sc).fontSize)
    const serif = parseFloat(getComputedStyle(sc.parentElement).fontSize)
    const next = sc.nextSibling && sc.nextSibling.textContent ? sc.nextSibling.textContent[0] : ''
    const g = glyph(sc.textContent, size, serif, /[bdfhklt0-9A-Z]/.test(next))
    if (!isFinite(g.bandR)) continue
    sc.style.marginRight = ((g.bandR + 0.025 * serif - g.adv) / size).toFixed(3) + 'em'
    const prev = sc.previousSibling
    if (prev && prev.nodeType === 3 && /\s$/.test(prev.textContent)) {
      const ml = Math.max(0, 0.3 * serif - g.space - g.bandL, 0.1 * serif - g.space - g.inkL)
      sc.style.marginLeft = (ml / size).toFixed(3) + 'em'
    }
  }
  const clipped = (el) => el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2
  for (const el of document.querySelectorAll('[data-fitw]')) {
    const max = Number(el.dataset.fitw)
    let size = parseFloat(getComputedStyle(el).fontSize)
    const min = size * 0.6
    while (el.getBoundingClientRect().width > max && size > min) {
      size -= 2
      el.style.fontSize = size + 'px'
    }
  }
  // Keep Frame B title descenders (g, j, p, q, y) clear of the subtitle line.
  for (const sub of document.querySelectorAll('.B .sub')) {
    const ttl = sub.parentElement.querySelector('.ttl')
    const probe = document.createElement('span')
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
    ttl.appendChild(probe)
    const base = probe.getBoundingClientRect().bottom
    probe.remove()
    const size = parseFloat(getComputedStyle(ttl).fontSize)
    const ctx = new OffscreenCanvas(8, 8).getContext('2d')
    ctx.font = `${size}px "Gilda Display"`
    const sr = sub.getBoundingClientRect()
    let bottom = 0
    let x = ttl.getBoundingClientRect().left
    for (const n of ttl.childNodes) {
      if (n.nodeType === 1 && n.classList.contains('sc')) {
        x = n.getBoundingClientRect().right
        continue
      }
      for (const ch of n.textContent) {
        const m = ctx.measureText(ch)
        if (x < sr.right && /[gjpqy,]/.test(ch)) bottom = Math.max(bottom, base + m.actualBoundingBoxDescent)
        x += m.width
      }
    }
    const subTop = sr.top + (sr.height - parseFloat(getComputedStyle(sub).fontSize) * 0.74) / 2
    const overlap = bottom + 5 - subTop
    if (bottom && overlap > 0) {
      const d = Math.min(overlap, 12)
      sub.style.top = sub.offsetTop + d + 'px'
      if (overlap > d) ttl.style.top = ttl.offsetTop - (overlap - d) + 'px'
    }
  }
  for (const el of document.querySelectorAll('[data-fit]')) {
    const kids = [el, ...el.querySelectorAll('*')].filter((k) => getComputedStyle(k).fontSize)
    const base = kids.map((k) => parseFloat(getComputedStyle(k).fontSize))
    let scale = 1
    while (clipped(el) && scale > 0.7) {
      scale -= 0.025
      kids.forEach((k, i) => (k.style.fontSize = (base[i] * scale).toFixed(2) + 'px'))
    }
  }
  const report = []
  document.querySelectorAll('.slide').forEach((slide, i) => {
    const box = slide.getBoundingClientRect()
    for (const el of slide.querySelectorAll('[data-fit],[data-fitw],.card,.panel,.tbl,.quote,.sub,.lead')) {
      const r = el.getBoundingClientRect()
      const label = (el.className || el.tagName) + ' «' + el.textContent.trim().slice(0, 40) + '»'
      if (el.matches('[data-fit],.card,.tbl') && clipped(el)) report.push(`slide ${i + 1}: terpotong ${label}`)
      if (r.right > box.right + 1 || r.bottom > box.bottom + 1 || r.left < box.left - 1)
        report.push(`slide ${i + 1}: keluar kanvas ${label}`)
      if (el.matches('[data-fitw]') && Number(el.dataset.fitw) < r.width - 2) report.push(`slide ${i + 1}: judul terlalu lebar ${label}`)
    }
  })
  return report
}

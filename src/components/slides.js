import { $, $$, dialogSetup } from './shell.js'
import { clean, slideUrl, number, text } from '../data/portal.js'
// Use the original classroom decks as the authority. Only import lesson content,
// never their styles, scripts, navigation, embedded media or inline handlers.
async function readSlides(url) {
  const response = await fetch(url)
  if (!response.ok) throw Error('Slide')
  const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
  const elements = $$('.slide', doc)
  if (!elements.length) throw Error('Slide')
  return elements.map((el) => {
    const title = $('h2', el).textContent.trim()
    const body = $('.slide-content', el)
    $$('.cover-actions,script,style,iframe,button,a', body).forEach((child) => child.remove())
    $$('*', body).forEach((child) => {
      for (const attr of [...child.attributes])
        if (!['class', 'colspan', 'rowspan'].includes(attr.name)) child.removeAttribute(attr.name)
    })
    return {
      title,
      html: `<div class="slide-copy"><h4>${text(title)}</h4><p>${text($('.slide-subtitle', el)?.textContent)}</p>${clean(body.innerHTML)}</div>`,
    }
  })
}
export async function mountDeck(root, m) {
  const deck = m.slideDeck
  const slides = deck
    ? deck.titles.map((title, i) => ({
        title,
        html: `<img width="1280" height="720" alt="${text(title)}" src="${slideUrl(m, i)}">`,
      }))
    : await readSlides(m.directLinks[0].url)
  if (!root.isConnected) return
  let index = 0
  root.innerHTML = `<div class="slide-body"></div>
 <div class="deck-nav"><button class="circle" aria-label="Slide sebelumnya" data-prev>←</button>
 <span class="index" aria-live="polite"></span>
 <button class="circle" aria-label="Slide berikutnya" data-next>→</button>
 <button class="pill line" data-zoom>Perbesar</button></div>`
  const zoom = dialogSetup(document.createElement('dialog'))
  zoom.className = 'zoom'
  zoom.setAttribute('aria-label', 'Slide layar penuh')
  zoom.innerHTML = `<div><button class="pill" data-close>Tutup ×</button>${root.innerHTML}</div>`
  $('[data-zoom]', zoom).remove()
  root.after(zoom)
  function draw(delta) {
    index = (index + delta + slides.length) % slides.length
    for (const el of [root, zoom]) {
      if (el === zoom && !zoom.open) continue
      $('.slide-body', el).innerHTML = slides[index].html
      $('.index', el).textContent = number(index + 1) + ' / ' + number(slides.length)
      $('.slide-body', el).scrollTop = 0
    }
  }
  for (const el of [root, zoom]) {
    $('[data-prev]', el).onclick = () => draw(-1)
    $('[data-next]', el).onclick = () => draw(1)
    el.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        draw(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }
  }
  $('[data-zoom]', root).onclick = () => {
    zoom.showModal()
    draw(0)
  }
  draw(0)
}

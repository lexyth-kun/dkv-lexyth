import { $, $$, dialogSetup, afterClose, yieldTask } from './shell.js'
import { clean } from '../data/portal.js'
export async function mountQuiz(container, id) {
  await yieldTask()
  await import('/assets/kuis-materi.js')
  if (!container.isConnected) return
  function labels() {
    $$('input[data-field],textarea', container).forEach((el) =>
      el.setAttribute(
        'aria-label',
        el.closest('.bb-quiz-qcard')?.querySelector('.bb-quiz-qtext')?.textContent || el.placeholder,
      ),
    )
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (node.data.includes('—') && !node.parentElement.closest('textarea,.bb-quiz-input'))
        node.data = clean(node.data)
    }
  }
  window.BinaBangsaQuiz.renderInline(container, id, { theme: 'light', onUpdate: labels })
  labels()
}
export async function quickQuiz(id) {
  const dialog = dialogSetup(document.createElement('dialog'))
  dialog.className = 'quiz-modal'
  dialog.setAttribute('aria-label', 'Kuis singkat')
  dialog.innerHTML =
    '<div><button class="pill" data-close>Tutup ×</button><div class="quiz-content"></div></div>'
  document.body.append(dialog)
  afterClose(dialog, () => dialog.remove())
  dialog.showModal()
  try {
    await mountQuiz($('.quiz-content', dialog), id)
  } catch {
    dialog.close()
    throw Error('Kuis')
  }
}

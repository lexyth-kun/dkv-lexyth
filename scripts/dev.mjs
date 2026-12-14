import { execFileSync } from 'node:child_process'
import { watch } from 'node:fs'
import { serve } from './server.mjs'
function compile() {
  execFileSync(process.execPath, ['build.mjs'], { stdio: 'inherit' })
}
compile()
const server = await serve(Number(process.env.PORT || 4173))
console.log('http://127.0.0.1:' + server.address().port)
let timer
watch('src', { recursive: true }, () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    try {
      compile()
    } catch {
      console.error('Build gagal')
    }
  }, 100)
})

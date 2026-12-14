import { $, notify } from './shell.js'
import { number } from '../data/portal.js'

export function reel() {
  const video = $('#reelVideo'),
    play = $('#playReel'),
    mute = $('#muteReel'),
    seek = $('#seek'),
    sound = $('#sound')
  let audio
  const time = (seconds) => number(Math.floor(seconds / 60)) + ':' + number(Math.floor(seconds % 60))
  function update() {
    play.textContent = video.paused ? 'Putar' : 'Jeda'
    mute.textContent = video.muted ? 'Nyalakan suara' : 'Bisukan'
    const total = video.duration || 0
    seek.max = total || 1
    seek.disabled = !total
    seek.value = video.currentTime
    $('#time').textContent = time(video.currentTime) + ' / ' + time(total)
    seek.setAttribute('aria-valuetext', time(video.currentTime))
  }
  for (const type of ['timeupdate', 'durationchange', 'volumechange', 'pause', 'play', 'ended'])
    video.addEventListener(type, update)
  play.onclick = async () => {
    if (!video.paused) {
      video.pause()
      return
    }
    if (!video.src) video.src = '/showreel.mp4'
    try {
      await video.play()
    } catch {
      notify('Video belum bisa diputar. Periksa koneksi lalu coba lagi.')
    }
  }
  video.onclick = () => play.click()
  mute.onclick = () => {
    video.muted = !video.muted
  }
  seek.oninput = () => (video.currentTime = Number(seek.value))
  update()
  // A quiet, slowly beating chord. Never start an audio context before a gesture.
  sound.onclick = async () => {
    try {
      if (!audio) {
        audio = new AudioContext()
        const gain = audio.createGain()
        gain.gain.value = 0.026
        gain.connect(audio.destination)
        for (const hz of [110, 164.81, 220, 220.4, 277.18, 329.63, 440.23]) {
          const wave = audio.createOscillator()
          wave.frequency.value = hz
          wave.connect(gain)
          wave.start()
        }
      }
      if (sound.getAttribute('aria-pressed') === 'true') await audio.suspend()
      else await audio.resume()
      sound.setAttribute('aria-pressed', String(audio.state === 'running'))
    } catch {
      notify('Musik tidak tersedia di peramban ini.')
    }
  }
  video.addEventListener('play', () => {
    if (audio?.state === 'running') sound.click()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      video.pause()
      if (audio?.state === 'running') sound.click()
    }
  })
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause()
  }).observe(video)
}

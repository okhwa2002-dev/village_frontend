export function toast(message, type = 'error') {
  const el = document.createElement('div')
  el.className = `toast toast-${type}`
  el.textContent = message
  document.body.appendChild(el)

  requestAnimationFrame(() => el.classList.add('toast-show'))

  setTimeout(() => {
    el.classList.remove('toast-show')
    el.addEventListener('transitionend', () => el.remove(), { once: true })
  }, 3000)
}
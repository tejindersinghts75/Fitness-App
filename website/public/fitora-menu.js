window.addEventListener('click', event => {
  if (event.target.closest('a, button, input, textarea, select, .framer-mkuig1-container')) return
  for (const toggle of document.querySelectorAll('.framer-mkuig1-container [data-highlight]')) {
    if (toggle.getClientRects().length && /close/i.test(toggle.textContent)) {
      for (const type of ['pointerdown', 'pointerup']) {
        toggle.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse', isPrimary: true, pointerId: 1 }))
      }
      break
    }
  }
}, true)

const menu = document.querySelector('#menu')
function toggleMenu(open) {
  menu.closest('nav').classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false)
})
const article = document.querySelector('#article')
document.querySelector('[href="#article"]').onclick = event => {
  event.preventDefault()
  article.showModal()
}
article.querySelector('button').onclick = () => article.close()

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus({preventScroll: true})
  }
})
document.addEventListener('click', event => {
  if (!event.target.closest('#navigation')) toggleMenu(false)
})

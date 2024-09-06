document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('click', (e) => {
    // table variant
    if (!(e.target.closest('a') || e.target.closest('button') || e.target.closest('input') || e.target.closest('label'))) {
      if (e.target.closest('.js-collapseOpen')) {
        let trParent = e.target.closest('.js-collapseOpen').closest('tr')
        let trItem = trParent.nextElementSibling.querySelector('.js-collapseTableContainer')
        let trIcon = trParent.querySelector('.js-collapseIcon')

        trParent.classList.toggle('bg-gray-50')
        trItem.classList.toggle('h-0')
        trIcon.classList.toggle('rotate-90')
      }

      // div
      let parent = e.target.closest('[data-collapse]')
      let toggle = parent.querySelector('[data-collapse-toggle]')
      let icon = parent.querySelector('[data-collapse-icon]')
      let content = parent.querySelector('[data-collapse-content]')

      if (!e.target.closest('[data-collapse-content]') && parent) {
        toggle.classList.toggle('bg-gray-50')
        content.classList.toggle('h-0')
        icon.classList.toggle('rotate-90')
      }
    }
  })
})

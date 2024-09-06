import './popper'

document.addEventListener('DOMContentLoaded', () => {
  // -------
  const MODALS = document.querySelectorAll('[data-modal]')

  document.addEventListener('click', (e) => {
    // modals
    const modalOpenButton = e.target.closest('[data-modal-open]')
    const modalCloseButton = e.target.closest('[data-modal-close]')
    const modalCloseAllButton = e.target.closest('[data-modal-close-all]')

    if (modalOpenButton || modalCloseButton || modalCloseAllButton) {
      MODALS.forEach((modal) => {
        if (modalOpenButton && modal.dataset.modal === modalOpenButton.dataset.modalOpen) {
          MODAL_ACTION.showModal(modal)
        }
        if (modalCloseButton && modal.dataset.modal === modalCloseButton.dataset.modalClose) {
          MODAL_ACTION.hideModal(modal)
        }
        if (modalCloseAllButton) {
          MODAL_ACTION.hideModal(modal)
        }
      })
    }

    // sidebar
    const sidebarSwitcher = e.target.closest('.js-sidebar-switcher')

    if (sidebarSwitcher) {
      SIDEBAR.toggleSidebar()
    }

    // back to top
    const backToTop = e.target.closest('.js-back-to-top')

    if (backToTop) {
      window.scrollTo(0, 0)
    }
  })
})

const MODAL_ACTION = {
  showModal(modal) {
    document.querySelector('[data-modal-overlay]').classList.remove('hidden')
    document.querySelector('[data-layout]').classList.add('filter')
    document.querySelector('[data-layout]').classList.add('blur-sm')
    modal.classList.remove('hidden')
  },
  hideModal(modal) {
    document.querySelector('[data-modal-overlay]').classList.add('hidden')
    document.querySelector('[data-layout]').classList.remove('filter')
    document.querySelector('[data-layout]').classList.remove('blur-sm')
    modal.classList.add('hidden')
  },
}

const SIDEBAR = {
  toggleSidebar() {
    document.querySelector('.js-sidebar').classList.toggle('md:max-w-xs')
    document.querySelector('.js-sidebar').classList.toggle('md:max-w-[151px]')
    document.querySelector('.js-sidebar').classList.toggle('md:pb-16')
    document.querySelector('.js-sidebar').classList.toggle('md:pb-14')

    document.querySelector('.js-sidebar').classList.toggle('md:px-9')
    document.querySelector('.js-sidebar').classList.toggle('md:px-6')

    document.querySelector('.js-sidebar-switcher').classList.toggle('ml-auto')
    document.querySelector('.js-sidebar-switcher').classList.toggle('mx-auto')
    document.querySelector('.js-sidebar-switcher').classList.toggle('transform')
    document.querySelector('.js-sidebar-switcher').classList.toggle('rotate-180')

    document.querySelectorAll('.js-sidebar-item-text').forEach((item) => {
      item.classList.toggle('md:hidden')
      item.classList.toggle('md:flex')
    })

    document.querySelector('.js-sidebar-navigation').classList.toggle('md:mx-auto')
    document.querySelector('.js-sidebar-navigation').classList.toggle('md:ml-0')
    document.querySelector('.js-sidebar-navigation').classList.toggle('md:mt-6')

    document.querySelector('.js-footer-shield').classList.toggle('md:mx-auto')
    document.querySelector('.js-footer-powered').classList.toggle('md:hidden')
    document.querySelector('.js-footer-transcard').classList.toggle('md:hidden')
    document.querySelector('.js-footer-separator').classList.toggle('md:hidden')
  },
}

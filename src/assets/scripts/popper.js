import { createPopper } from '@popperjs/core'

document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
  const button = dropdown.querySelector('[data-dropdown-button]')
  const tooltip = dropdown.querySelector('[data-dropdown-tooltip]')
  const offsetSkidding = parseInt(dropdown.dataset.dropdownOffsetSkidding)
  const offsetDistance = parseInt(dropdown.dataset.dropdownOffsetDistance)
  const flipOff = dropdown.dataset.dropdownFlipOff
  const sameWidth = dropdown.dataset.dropdownSameWidth

  const popperInstance = createPopper(button, tooltip, {
    placement: dropdown.dataset.dropdownPlacement || 'right',
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [offsetSkidding ? offsetSkidding : 0, offsetDistance ? offsetDistance : 6],
        },
      },
      {
        name: 'flip',
        options: {
          flipVariations: !flipOff,
        },
      },
      {
        name: 'preventOverflow',
        options: {
          padding: { top: 16, right: 0, bottom: 16, left: 0 },
        },
      },
      {
        name: 'sameWidth',
        enabled: sameWidth !== undefined,
        fn: ({ state }) => {
          state.styles.popper.width = `${state.rects.reference.width}px`
        },
        phase: 'beforeWrite',
        requires: ['computeStyles'],
        effect: ({ state }) => {
          state.elements.popper.style.width = `${state.elements.reference.clientWidth}px`
        },
      },
    ],
    strategy: 'fixed',
  })

  function show() {
    console.log('show')
    // Make the tooltip visible
    tooltip.setAttribute('data-show', '')

    // Enable the event listeners
    popperInstance.setOptions((options) => ({
      ...options,
      modifiers: [
        ...options.modifiers,
        { name: 'eventListeners', enabled: true },
      ],
    }))

    // Update its position
    popperInstance.update()
  }

  function hide() {
    console.log('hide')
    // Hide the tooltip
    tooltip.removeAttribute('data-show')

    // Disable the event listeners
    popperInstance.setOptions((options) => ({
      ...options,
      modifiers: [
        ...options.modifiers,
        { name: 'eventListeners', enabled: false },
      ],
    }))
  }

  function toggle() {
    if (tooltip.hasAttribute('data-show')) {
      console.log('Has')
      hide()
    } else {
      show()
    }
  }

  let showEvents
  let hideEvents

  if (dropdown.dataset.dropdownClick !== undefined) {
    button.addEventListener('click', toggle)
    document.addEventListener('click', (event) => {
      if (
        tooltip.hasAttribute('data-show') &&
        !button.contains(event.target) &&
        !dropdown.contains(event.target)
      ) {
        hide()
      }
    })
  } else {
    showEvents = ['mouseenter', 'focus']
    hideEvents = ['mouseleave', 'blur']

    showEvents.forEach((event) => {
      button.addEventListener(event, show)
    })

    hideEvents.forEach((event) => {
      button.addEventListener(event, hide)
    })
  }
})

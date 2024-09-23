export const focusButton = (focusColorClass?: string) => {
  return `focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white ${focusColorClass || 'focus:ring-smart-secondary'}`
}

// export const focusInput = (focusColorClass?: string) => {
//   return `focus:outline-none focus:ring-1 focus:ring-smart-secondary ${focusColorClass || 'focus:border-smart-secondary'}`
// }

export const focusItem = (focusColorClass?: string) => {
  return `focus:outline-none focus:ring-2 focus:ring-smart-secondary ${focusColorClass || 'focus:border-smart-secondary'}`
}
export const link = () => {
  return `text-smart-main hover:text-smart-main-darken hover:underline`
}

// src/directives/number-only.directive.ts
import { Directive } from 'vue'

export const vAlphaNumberWithSpaceOnly: Directive = {
  beforeMount(el) {
    const inputElement = el as HTMLInputElement

    const handleInput = (event: Event) => {
      const target = event.target as HTMLInputElement
      
      // Remove non-numeric characters
      const filteredValue = target.value.replace(/[^0-9a-zA-Z ]/g, '')
      
      // Only update if the value has actually changed
      if (target.value !== filteredValue) {
        // Use nextTick or setTimeout to break potential recursive call
        // setTimeout(() => {
          target.value = filteredValue
          
          // Create a new input event
          const inputEvent = new Event('input')
          
          // Dispatch the event
          target.dispatchEvent(inputEvent)
        // }, 0)
      }
    }

    inputElement.addEventListener('input', handleInput)

    // Store the event listener for potential removal
    ;(el as any).__numberOnlyHandler = handleInput
  },

  unmounted(el) {
    const handler = (el as any).__numberOnlyHandler
    if (handler) {
      el.removeEventListener('input', handler)
    }
  }
}
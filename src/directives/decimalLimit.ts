import type { DirectiveBinding } from 'vue'

type ExchangeType = 'NSECURR' | 'BSECURR' | string | number

function getLimit(value: ExchangeType): number {
    if (typeof value === 'number') return value // direct numeric limit

    switch (value) {
        case 'NSECURR':
        case 'BSECURR':
            return 4
        default:
            return 2
    }
}

function formatValue(value: string, limit: number): string {
    const regex = new RegExp(`^(\\d+)(\\.\\d{0,${limit}})?.*$`)
    return value
        .replace(/[^0-9.]/g, '')
        .replace(/(\..*?)\..*/g, '$1')
        .replace(regex, '$1$2')
}

const decimalLimit = {
    mounted(el: HTMLInputElement, binding: DirectiveBinding<ExchangeType>) {
        // keep the latest binding value in element dataset (reactive workaround)
        el.dataset.decimalLimit = String(binding.value)

        const handleInput = (e: Event) => {
            const target = e.target as HTMLInputElement
            const currentValue = el.dataset.decimalLimit as ExchangeType
            const limit = getLimit(currentValue)
            const formatted = formatValue(target.value, limit)
            if (formatted !== target.value) {
                target.value = formatted
                target.dispatchEvent(new Event('input'))
            }
        }

        el.addEventListener('input', handleInput)
            ; (el as any)._decimalLimitCleanup = () => {
                el.removeEventListener('input', handleInput)
            }
    },

    updated(el: HTMLInputElement, binding: DirectiveBinding<ExchangeType>) {
        // update stored exchange value whenever binding changes
        el.dataset.decimalLimit = String(binding.value)

        // reformat the current input immediately
        const limit = getLimit(binding.value)
        const formatted = formatValue(el.value, limit)
        if (formatted !== el.value) {
            el.value = formatted
            el.dispatchEvent(new Event('input'))
        }
    },

    unmounted(el: HTMLInputElement) {
        if ((el as any)._decimalLimitCleanup) {
            (el as any)._decimalLimitCleanup()
        }
    },
}

export default decimalLimit

function formatInput(value: number): string
function formatInput(value: string): string
function formatInput(value: Date): string
function formatInput(value: number | string | Date): string {
    if (value instanceof Date) return value.toISOString()
    switch (typeof value) {
        case 'number': return value.toFixed(2)
        case 'string': return value.trim()
        default: {
            const rest: never = value
            return rest
        }
    }
}

console.log(formatInput(5))
console.log(formatInput('  Привет  '))
console.log(formatInput(new Date('2026-01-01')))

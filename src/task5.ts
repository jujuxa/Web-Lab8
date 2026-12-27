type Step<A, B> = (value: A) => B

function applyPipeline<A, B>(value: A, first: Step<A, B>): B
function applyPipeline<A, B, C>(value: A, first: Step<A, B>, second: Step<B, C>): C
function applyPipeline<A, B, C, D>(value: A, first: Step<A, B>, second: Step<B, C>, third: Step<C, D>): D
function applyPipeline<A, B, C, D>(value: A, first: Step<A, B>, second?: Step<B, C>, third?: Step<C, D>): B | C | D {
    const a = first(value)
    if (!second) return a
    const b = second(a)
    return third ? third(b) : b
}

const double = (x: number) => x * 2
const toText = (x: number) => x.toFixed(1)
const label = (text: string) => 'Итог ' + text
console.log(applyPipeline(3, double))
console.log(applyPipeline(3, double, toText))
console.log(applyPipeline(3, double, toText, label))
// applyPipeline(3, double, label) // double возвращает число, а label ждёт строку

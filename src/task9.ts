type DeepReadonly<T> = T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T

function deepFreeze<T>(obj: T): DeepReadonly<T> {
    if (obj !== null && typeof obj === 'object') {
        for (const key in obj) deepFreeze(obj[key])
        Object.freeze(obj)
    }
    // К этому моменту заморожены и сам объект, и все его вложенные значения.
    return obj as DeepReadonly<T>
}

const group = deepFreeze({
    course: { name: 'Web', students: [{ name: 'Байэль' }] }
})
console.log(Object.isFrozen(group), Object.isFrozen(group.course))
console.log(Object.isFrozen(group.course.students), Object.isFrozen(group.course.students[0]))
// group.course.name = 'JS' // Поле доступно только для чтения.
// group.course.students[0].name = 'Иван' // Вложенное поле также защищено.
// group.course.students[0] = { name: 'Иван' } // Нельзя заменить элемент массива.

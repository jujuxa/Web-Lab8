function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
    if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
        throw new RangeError('Размер блока должен быть положительным целым числом')
    }
    const result: T[][] = []
    for (let i = 0; i < items.length; i += chunkSize) {
        result.push(items.slice(i, i + chunkSize))
    }
    return result
}

console.log(chunkArray([1, 2, 3, 4, 5], 2))
console.log(chunkArray(['a', 'b', 'c'], 2))
console.log(chunkArray([], 2))
try {
    console.log(chunkArray([1, 2], 0))
} catch (error) {
    console.log(String(error))
}

function addTag(tags: readonly string[], tag: string): string[] {
    return tags.includes(tag) ? [...tags] : [...tags, tag]
}

function removeTag(tags: readonly string[], tag: string): string[] {
    return tags.filter(item => item !== tag)
}

function mergeTags(first: readonly string[], second: readonly string[]): string[] {
    return [...new Set([...first, ...second])]
}

const first = ['js', 'css', 'js']
const second = ['css', 'JS']
console.log(addTag(second, 'html'))
console.log(addTag(second, 'JS'))
console.log(removeTag(first, 'js'))
console.log(mergeTags(first, second))
console.log(first, second)

interface Repository<T extends { id: string }> {
    create(item: T): T
    findById(id: string): T | undefined
    update(id: string, changes: Partial<Omit<T, 'id'>>): T | undefined
    delete(id: string): boolean
}

class MemoryRepository<T extends { id: string }> implements Repository<T> {
    private items = new Map<string, T>()

    create(item: T): T {
        if (this.items.has(item.id)) throw new Error('Этот ID уже занят')
        this.items.set(item.id, item)
        return item
    }

    findById(id: string) {
        return this.items.get(id)
    }

    update(id: string, changes: Partial<Omit<T, 'id'>>) {
        const item = this.findById(id)
        if (!item) return undefined
        const updated = { ...item, ...changes, id }
        this.items.set(id, updated)
        return updated
    }

    delete(id: string) {
        return this.items.delete(id)
    }
}

type Book = { id: string; title: string }
const books = new MemoryRepository<Book>()
const book = books.create({ id: '1', title: 'Война и мир' })
console.log(books.findById('1'))
try {
    books.create(book)
} catch (error) {
    console.log(String(error))
}
console.log(books.update('1', { title: 'Война и мир. Том 1' }))
console.log(books.delete('1'))
console.log(books.findById('1'), books.update('1', {}), books.delete('1'))

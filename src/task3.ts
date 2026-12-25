type UserId = string & { readonly brand: unique symbol }

function isUserId(value: unknown): value is UserId {
    return typeof value === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
}

function getUserProfile(id: UserId) {
    return { id, name: 'Байэль' }
}

const examples: unknown[] = ['12345678-90ab-cdef-1234-567890abcdef', 'abc', 10]
for (const value of examples) {
    if (isUserId(value)) console.log(getUserProfile(value))
    else console.log('Неверный ID', value)
}

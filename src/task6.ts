type Invoice = { id: string; amount: number; status: 'paid' | 'free' }

function sumByStatus(invoices: readonly Invoice[]): { paid: number; free: number } {
    return invoices.reduce((sum, item) => {
        sum[item.status] += item.amount
        return sum
    }, { paid: 0, free: 0 })
}

console.log(sumByStatus([
    { id: '1', amount: 10, status: 'paid' },
    { id: '2', amount: 25, status: 'free' },
    { id: '3', amount: 5, status: 'paid' }
]))
console.log(sumByStatus([]))

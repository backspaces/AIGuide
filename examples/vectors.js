const a = [3, 2]
const b = [1, 4]

console.log('a', a)
console.log('b', b)
console.log('dimensions', a.length)

function add(a, b) {
    return a.map((value, i) => value + b[i])
}

console.log('add', add(a, b))

function scale(v, n) {
    return v.map(value => value * n)
}

console.log('scale', scale(a, 2))

function dot(a, b) {
    let sum = 0
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i]
    }
    return sum
}

console.log('dot', dot(a, b))

const m = [
    [1, 2, 3],
    [4, 5, 6],
]

console.log('matrix', m)
console.log('rows', m.length)
console.log('columns', m[0].length)

console.log('first row', m[0])
console.log('second row', m[1])
console.log('element', m[1][2])

function matVec(m, v) {
    return m.map(row => dot(row, v))
}

const v = [1, 2, 3]
console.log('vector', v)
console.log('matVec', matVec(m, v))

const n = [
    [1, 2],
    [3, 4],
    [5, 6],
]

function transpose(m) {
    const firstRow = m[0]

    return firstRow.map((_, i) => {
        const column = m.map(row => row[i])
        return column
    })
}

console.log('n', n)
console.log('transpose', transpose(n))

function matMul(m, n) {
    const columns = transpose(n)

    return m.map(row => {
        return columns.map(col => dot(row, col))
    })
}

console.log('matMul', matMul(m, n))

//
// const mm = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
//     [10, 11, 12],
// ]
// const nn = transpose(mm)
// console.log('mm', mm)
// console.log('transpose', nn)

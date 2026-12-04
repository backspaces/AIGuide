export function add(a, b) {
    return a.map((value, i) => value + b[i])
}

export function scale(v, n) {
    return v.map(value => value * n)
}

export function dot(a, b) {
    let sum = 0
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i]
    }
    return sum
}

export function matVec(m, v) {
    return m.map(row => dot(row, v))
}

export function transpose(m) {
    const firstRow = m[0]

    return firstRow.map((_, i) => {
        const column = m.map(row => row[i])
        return column
    })
}

export function matMul(m, n) {
    const columns = transpose(n)

    return m.map(row => {
        return columns.map(col => dot(row, col))
    })
}

export function randomVector(dimensions) {
    return Array.from({ length: dimensions }, () => {
        return Math.random() * 2 - 1
    })
}

export function randomMatrix(rows, columns) {
    return Array.from({ length: rows }, () => {
        return randomVector(columns)
    })
}

export function magnitude(v) {
    return Math.sqrt(dot(v, v))
}

export function cosineSimilarity(a, b) {
    return dot(a, b) / (magnitude(a) * magnitude(b))
}

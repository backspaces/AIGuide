const vocabulary = ['b', 'a', 'n', 'an', 'ban']

const embeddings = [
    [0.2, 0.8, -0.1],
    [0.5, -0.3, 0.7],
    [-0.4, 0.1, 0.6],
    [0.3, 0.6, 0.2],
    [0.7, 0.2, -0.5],
]

console.log('vocabulary', vocabulary)
console.log('embeddings', embeddings)
console.log('vocabulary size', embeddings.length)
console.log('embedding dimensions', embeddings[0].length)

function embed(ids, matrix) {
    return ids.map(id => matrix[id])
}

const ids = [4, 3, 1]

console.log('ids', ids)
console.log(
    'tokens',
    ids.map(id => vocabulary[id])
)
console.log('embedded', embed(ids, embeddings))

function randomVector(dimensions) {
    return Array.from({ length: dimensions }, () => {
        return Math.random() * 2 - 1
    })
}

console.log('random vector', randomVector(3))

function randomMatrix(rows, columns) {
    return Array.from({ length: rows }, () => {
        return randomVector(columns)
    })
}

const randomEmbeddings = randomMatrix(vocabulary.length, 3)

console.log('random embeddings', randomEmbeddings)
console.log('random embedded', embed(ids, randomEmbeddings))
console.log('anan embedded', embed([3, 3], randomEmbeddings))

function dot(a, b) {
    let sum = 0
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i]
    }
    return sum
}

const a = embeddings[1]
const an = embeddings[3]
const ban = embeddings[4]

console.log('a', a)
console.log('an', an)
console.log('ban', ban)

console.log('dot a, an', dot(a, an))
console.log('dot a, ban', dot(a, ban))
console.log('dot an, ban', dot(an, ban))

function magnitude(v) {
    return Math.sqrt(dot(v, v))
}

console.log('magnitude [3, 4]', magnitude([3, 4]))
console.log('magnitude a', magnitude(a))
console.log('magnitude an', magnitude(an))
console.log('magnitude ban', magnitude(ban))

function cosineSimilarity(a, b) {
    return dot(a, b) / (magnitude(a) * magnitude(b))
}

console.log('similarity a, an', cosineSimilarity(a, an))
console.log('similarity a, ban', cosineSimilarity(a, ban))
console.log('similarity an, ban', cosineSimilarity(an, ban))
console.log('similarity a, a', cosineSimilarity(a, a))

const x = [3, 4]
const y = [6, 8]
const z = [-4, 3]

console.log('dot x, y', dot(x, y))
console.log('similarity x, y', cosineSimilarity(x, y))

console.log('dot x, z', dot(x, z))
console.log('similarity x, z', cosineSimilarity(x, z))

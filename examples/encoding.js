import { train, merge } from '../lib/bpe.js'

const trainingText = 'banana'
const { rules } = train([...trainingText], 2, 1)
console.log('learned rules', rules)

let tokens = [...trainingText]
console.log('original', tokens)

for (const rule of rules) {
    tokens = merge(tokens, rule)
    console.log(rule, tokens)
}

const vocabulary = [...new Set(trainingText)]

for (const rule of rules) {
    const [a, b] = rule.split(',')
    vocabulary.push(a + b)
}

console.log('vocabulary', vocabulary)

const tokenToId = new Map(vocabulary.map((token, id) => [token, id]))
console.log('tokenToId', tokenToId)

function encode(text) {
    let tokens = [...text]

    for (const rule of rules) {
        tokens = merge(tokens, rule)
    }

    return tokens.map(token => tokenToId.get(token))
}

function decode(ids) {
    return ids.map(id => vocabulary[id]).join('')
}

for (const text of ['banana', 'ban', 'anan', 'nana']) {
    const ids = encode(text)
    console.log(text, ids, decode(ids))
}

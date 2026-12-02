import { train, merge } from './bpe.js'

const text = 'banana'
const { rules } = train([...text], 2, 1)
console.log('learned rules', rules)

let tokens = [...text]
console.log('original', tokens)

for (const rule of rules) {
    tokens = merge(tokens, rule)
    console.log(rule, tokens)
}

const vocabulary = [...new Set(text)]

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

const ids = encode('banana')
console.log('encoded', ids)
console.log('decoded', decode(ids))

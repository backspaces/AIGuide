const text = 'banana'
const tokens = [...text]
const vocabulary = [...new Set(tokens)]

console.log('text', text)
console.log('tokens', tokens)
console.log('vocabulary', vocabulary)

// Look up IDs using indexOf
const ids = tokens.map(token => vocabulary.indexOf(token))
console.log('ids', ids)

// Look up IDs using a Map
const tokenToId = new Map(vocabulary.map((token, id) => [token, id]))
console.log('tokenToId', tokenToId)

const mapIds = tokens.map(token => tokenToId.get(token))
console.log('mapIds', mapIds)

// Restore the original text
const restored = mapIds.map(id => vocabulary[id])
console.log('restored', restored)
console.log('restored text', restored.join(''))

// Extend the vocabulary
function addToken(token) {
    if (tokenToId.has(token)) return tokenToId.get(token)

    const id = vocabulary.length
    vocabulary.push(token)
    tokenToId.set(token, id)

    return id
}

console.log('add an', addToken('an'))
console.log('add ban', addToken('ban'))
console.log('add an again', addToken('an'))
console.log('vocabulary', vocabulary)
console.log('tokenToId', tokenToId)

// Manually supply merged tokens for now.
// Chapter 4 will derive these using BPE merge rules.
const mergedTokens = ['ban', 'an', 'a']
const mergedIds = mergedTokens.map(token => tokenToId.get(token))

console.log('merged tokens', mergedTokens)
console.log('merged ids', mergedIds)

const mergedRestored = mergedIds.map(id => vocabulary[id])
console.log('restored', mergedRestored)
console.log('restored text', mergedRestored.join(''))

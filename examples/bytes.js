const encoder = new TextEncoder()
const decoder = new TextDecoder()

function encode(text) {
    return [...encoder.encode(text)]
}

function decode(bytes) {
    return decoder.decode(new Uint8Array(bytes))
}

const text = 'Ciao, perché?'
const bytes = encode(text)

console.log('Text:', text)
console.log('Chars:', [...text])
console.log('Bytes:', bytes)
console.log('Decoded:', decode(bytes))

for (const char of ['a', 'é', '€', '😀']) {
    const bytes = encode(char)
    const bits = bytes.map(byte => byte.toString(2).padStart(8, '0'))
    console.log(char, bytes, `[${bits.join(', ')}]`)
}

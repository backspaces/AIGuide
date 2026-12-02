# 1. Characters and Bytes

[Back to README](README.md)

Before building a tokenizer, we need to understand how computers represent text as numbers. Neural networks operate on numbers rather than text.

## Characters

JavaScript can spread a string into an array of Unicode code points:

```js
const text = 'hello'
const chars = [...text]
console.log(chars)
// [ 'h', 'e', 'l', 'l', 'o' ]
```

A code point is not necessarily an entire visible character: some visible characters consist of multiple code points.

## TextEncoder

JavaScript's built-in `TextEncoder` converts text into UTF-8 bytes:

```js
const encoder = new TextEncoder()
const bytes = encoder.encode('hello')
console.log(bytes)
// Uint8Array(5) [ 104, 101, 108, 108, 111 ]
```

A `Uint8Array` is a typed array containing unsigned 8-bit integers, ranging from 0 to 255. There are 256 possible byte values.

We can use the spread operator to convert a typed array into an ordinary JavaScript array:

```js
const numbers = [...bytes]
```

## TextDecoder

`TextDecoder` reverses the process:

```js
const decoder = new TextDecoder()
const bytes = new Uint8Array([104, 101, 108, 108, 111])
console.log(decoder.decode(bytes))
// hello
```

## Unicode and UTF-8

Not every character requires the same number of bytes:

```js
const encoder = new TextEncoder()
for (const text of ['a', 'è', 'é', '中', '😊']) {
    console.log(text, [...encoder.encode(text)])
}
```

| Character | UTF-8 bytes | Byte count |
|---|---|---:|
| a | 97 | 1 |
| è | 195, 168 | 2 |
| é | 195, 169 | 2 |
| 中 | 228, 184, 173 | 3 |
| 😊 | 240, 159, 152, 138 | 4 |

UTF-8 can represent all Unicode scalar values using just 256 possible byte values.

## Our first example

Source: [examples/bytes.js](examples/bytes.js)

```js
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
```

Run from the repository root:

```sh
deno run examples/bytes.js
```

Output:

```text
Text: Ciao, perché?
Chars: [
  "C", "i", "a", "o",
  ",", " ", "p", "e",
  "r", "c", "h", "é",
  "?"
]
Bytes: [
   67, 105,  97, 111, 44,
   32, 112, 101, 114, 99,
  104, 195, 169,  63
]
Decoded: Ciao, perché?
```

The `Chars:` line spreads the text into 13 Unicode code points, including the comma, space, and question mark. Twelve code points use one UTF-8 byte each. The single code point `é` uses two bytes, `195` and `169`, for a total of 14 bytes.

No Deno permissions are required.

## Why bytes matter for AI

A byte-based tokenizer can begin with a vocabulary of 256 individual bytes. It can then learn to combine frequently occurring adjacent byte sequences into new tokens.

For example, the six bytes representing `banana` might eventually be represented by two learned tokens, corresponding to `ban` and `ana`. The exact result depends on the training data and learned merge rules.

Bytes and tokens are not the same thing. A token may represent a single byte or a sequence of bytes, and its integer ID identifies it in the tokenizer's vocabulary.

## Next chapter

In [Tokenization](tokens.md), we will implement a simple byte pair encoding (BPE) algorithm that discovers frequently occurring adjacent pairs and merges them into new tokens.

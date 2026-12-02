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

| Character | UTF-8 bytes        | Byte count |
| --------- | ------------------ | ---------: |
| a         | 97                 |          1 |
| è         | 195, 168           |          2 |
| é         | 195, 169           |          2 |
| 中        | 228, 184, 173      |          3 |
| 😊        | 240, 159, 152, 138 |          4 |

UTF-8 can represent all Unicode scalar values using just 256 possible byte values.

## How UTF-8 Recognizes Multibyte Characters

UTF-8 uses fixed rules that give each Unicode scalar value a standard sequence of bytes. `TextEncoder` uses those rules to write the bytes. `TextDecoder` uses the same rules to read the bytes and recover the text.

At the start of a code point, the leading bits of the first byte tell the decoder how many bytes to read. Each additional byte must start with `10`. These are called continuation bytes because they carry more bits of the same code point. In the table, each `x` is a bit that carries part of the code point's value.

| Binary pattern | Meaning                         |
| -------------- | ------------------------------- |
| 0xxxxxxx       | One-byte character              |
| 110xxxxx       | Start of a two-byte character   |
| 1110xxxx       | Start of a three-byte character |
| 11110xxx       | Start of a four-byte character  |
| 10xxxxxx       | Continuation byte               |

The character `é` uses decimal bytes `195` and `169`, written in binary as `11000011` and `10101001`. The first byte starts with `110`, so the decoder expects one more byte. The second starts with `10`, marking it as the continuation. The decoder removes those prefixes and joins the remaining bits, `00011` and `101001`, to recover the code point for `é`.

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

for (const char of ['a', 'é', '€', '😀']) {
    const bytes = encode(char)
    const bits = bytes.map(byte => byte.toString(2).padStart(8, '0'))
    console.log(char, bytes, `[${bits.join(', ')}]`)
}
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
a [ 97 ] [01100001]
é [ 195, 169 ] [11000011, 10101001]
€ [ 226, 130, 172 ] [11100010, 10000010, 10101100]
😀 [ 240, 159, 152, 128 ] [11110000, 10011111, 10011000, 10000000]
```

The `Chars:` line spreads the text into 13 Unicode code points, including the comma, space, and question mark. Twelve code points use one UTF-8 byte each. The single code point `é` uses two bytes, `195` and `169`, for a total of 14 bytes.

The final four lines show one-, two-, three-, and four-byte UTF-8 sequences.

No Deno permissions are required.

## Why bytes matter for AI

A byte-based tokenizer can begin with a vocabulary of 256 individual bytes. It can then learn to combine frequently occurring adjacent byte sequences into new tokens.

For example, the six bytes representing `banana` might eventually be represented by two learned tokens, corresponding to `ban` and `ana`. The exact result depends on the training data and learned merge rules.

Bytes and tokens are not the same thing. A token may represent a single byte or a sequence of bytes, and its integer ID identifies it in the tokenizer's vocabulary.

## UTF-8 and BPE

UTF-8 uses fixed encoding rules so systems can exchange and restore text as bytes. BPE learns merge rules from training text so a model can work with tokens that represent recurring pieces. Both use integers. UTF-8 integers are byte values from 0 to 255, while BPE token IDs identify entries in a tokenizer's vocabulary.

## Seeing the UTF-8 bit patterns

The loop at the end of the example prints each byte in decimal and binary.

```js
for (const char of ['a', 'é', '€', '😀']) {
    const bytes = encode(char)
    const bits = bytes.map(byte => byte.toString(2).padStart(8, '0'))
    console.log(char, bytes, `[${bits.join(', ')}]`)
}
```

```text
a [ 97 ] [01100001]
é [ 195, 169 ] [11000011, 10101001]
€ [ 226, 130, 172 ] [11100010, 10000010, 10101100]
😀 [ 240, 159, 152, 128 ] [11110000, 10011111, 10011000, 10000000]
```

`byte.toString(2)` converts the number to a base-2 string.

`padStart(8, '0')` adds leading zeros until the string is eight digits long, so you can see all eight bits of each byte. For example, decimal `97` becomes `1100001` and then `01100001`.

We use `bits.join(', ')` to display the binary strings without quotation marks while preserving their leading zeros.

- `a` starts with `0`, matching `0xxxxxxx` for one byte.
- `é` starts with `110`, matching `110xxxxx` for two bytes. Its second byte starts with `10`.
- `€` starts with `1110`, matching `1110xxxx` for three bytes. Both following bytes start with `10`.
- `😀` starts with `11110`, matching `11110xxx` for four bytes. All three following bytes start with `10`.

Each following byte in a multibyte sequence matches the continuation pattern `10xxxxxx`.

## Next chapter

In [Tokenization](tokens.md), we will implement a simple byte pair encoding (BPE) algorithm that discovers frequently occurring adjacent pairs and merges them into new tokens.

# 3. Vocabulary and Token IDs

[Back to README](README.md)

In [Tokenization](tokens.md), we learned how BPE training discovers pieces of text by merging adjacent tokens. Now we give each distinct piece an integer ID so a model can work with a sequence of numbers.

## Creating a vocabulary

The spread syntax turns `banana` into six character tokens. A `Set` keeps each distinct value once, in the order it first appeared. Spreading that set into an array gives us the vocabulary `["b", "a", "n"]`.

```js
const text = 'banana'
const tokens = [...text]
const vocabulary = [...new Set(tokens)]

console.log('text', text)
console.log('tokens', tokens)
console.log('vocabulary', vocabulary)
```

Array indexes start at zero, so `b` has ID 0, `a` has ID 1, and `n` has ID 2. Every occurrence of a token uses the same ID.

## Looking up IDs with `indexOf()`

`tokens.map()` calls the arrow function once per token and collects the returned values in a new array. `vocabulary.indexOf(token)` searches for the token and returns its index, or `-1` if the token is missing.

```js
// Look up IDs using indexOf
const ids = tokens.map(token => vocabulary.indexOf(token))
console.log('ids', ids)
```

All six character tokens are in the vocabulary, so the result is `[0, 1, 2, 1, 2, 1]`.

## Looking up IDs with a `Map`

The callback to `vocabulary.map()` receives both the token and its array index. It returns a `[token, id]` pair. `new Map()` uses those pairs as entries, with the token as the key and the ID as the value.

```js
// Look up IDs using a Map
const tokenToId = new Map(vocabulary.map((token, id) => [token, id]))
console.log('tokenToId', tokenToId)

const mapIds = tokens.map(token => tokenToId.get(token))
console.log('mapIds', mapIds)
```

`Array.map()` transforms an array into a new array. A JavaScript `Map` stores key–value pairs for lookup. Here, `tokens.map()` calls `tokenToId.get(token)` for each token, giving the same IDs as `indexOf()` without scanning the vocabulary for each lookup.

## Restoring the original text

To go from an ID back to a token, use the ID as an array index. The callback `id => vocabulary[id]` does this for every ID in `mapIds`.

```js
// Restore the original text
const restored = mapIds.map(id => vocabulary[id])
console.log('restored', restored)
console.log('restored text', restored.join(''))
```

`join('')` concatenates the restored tokens with an empty separator, producing `banana`.

## Extending the vocabulary

`addToken()` keeps the vocabulary array and the lookup map in sync. It first checks `tokenToId.has(token)`. If the token already exists, the function returns its existing ID before changing either collection.

```js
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
```

For a new token, `vocabulary.length` is the index of the next slot. The function appends the token with `push()`, records its ID with `set()`, and returns that ID. Adding `an` gives ID 3, and adding `ban` gives ID 4. Adding `an` again returns 3. Because every new entry goes at the end, existing tokens stay at their original indexes and keep their IDs.

## Representing the same text with fewer tokens

We supply `mergedTokens` by hand as `["ban", "an", "a"]`. The script applies no merge rules to produce that array. Tokenization determines which pieces to use and in what order. The vocabulary assigns an integer ID to each piece.

```js
// Manually supply merged tokens for now.
// Chapter 4 will derive these using BPE merge rules.
const mergedTokens = ['ban', 'an', 'a']
const mergedIds = mergedTokens.map(token => tokenToId.get(token))

console.log('merged tokens', mergedTokens)
console.log('merged ids', mergedIds)

const mergedRestored = mergedIds.map(id => vocabulary[id])
console.log('restored', mergedRestored)
console.log('restored text', mergedRestored.join(''))
```

The three merged tokens look up as `[4, 3, 1]`. Looking those IDs up in the vocabulary and joining their pieces gives the same text as the six character tokens.

| Representation | Tokens | IDs | Token count |
|---|---|---|---:|
| Characters | `["b", "a", "n", "a", "n", "a"]` | `[0, 1, 2, 1, 2, 1]` | 6 |
| Manually supplied merged tokens | `["ban", "an", "a"]` | `[4, 3, 1]` | 3 |

## Our vocabulary example

Source [examples/vocabulary.js](examples/vocabulary.js)

Run the example from the repository root with Deno.

```sh
deno run examples/vocabulary.js
```

```text
text banana
tokens [ "b", "a", "n", "a", "n", "a" ]
vocabulary [ "b", "a", "n" ]
ids [ 0, 1, 2, 1, 2, 1 ]
tokenToId Map(3) { "b" => 0, "a" => 1, "n" => 2 }
mapIds [ 0, 1, 2, 1, 2, 1 ]
restored [ "b", "a", "n", "a", "n", "a" ]
restored text banana
add an 3
add ban 4
add an again 3
vocabulary [ "b", "a", "n", "an", "ban" ]
tokenToId Map(5) { "b" => 0, "a" => 1, "n" => 2, "an" => 3, "ban" => 4 }
merged tokens [ "ban", "an", "a" ]
merged ids [ 4, 3, 1 ]
restored [ "ban", "an", "a" ]
restored text banana
```

No Deno permissions are required.

## Next chapter

In [Chapter 4: Encoding and Decoding](encoding.md), we will apply the learned BPE rules to choose tokens for new text, use the vocabulary to turn those tokens into IDs, and use the same vocabulary to restore text from IDs.

# 4. Encoding and Decoding

[Back to README](README.md)

In [Tokenization](tokens.md), we learned how to find merge rules. In [Vocabulary and Token IDs](vocabulary.md), we gave each token an integer ID. Now we use the learned rules and the vocabulary together to turn text into IDs and back again.

## Training text and input text

The training text is the example we use to discover reusable pieces. Here, `trainingText` is `banana`. Input text is any string we pass to `encode()` after training. The example encodes `banana` again, then tries `ban`, `anan`, and `nana` with the same rules and vocabulary.

## Learning the merge rules

The reusable [examples/bpe.js](examples/bpe.js) module exports five functions from the earlier tokenization example.

| Function | What it does |
|---|---|
| `pairs(tokens)` | Lists adjacent pairs in order. |
| `countPairs(tokens)` | Counts occurrences of each pair. |
| `bestPair(counts)` | Picks the most frequent pair, using the first one encountered to break a tie. |
| `merge(tokens, pair)` | Replaces each non-overlapping match with one joined token. |
| `train(tokens, steps, minCount)` | Repeats counting, choosing, and merging. It returns the final tokens and the ordered rules. |

The example imports `train` and `merge`. The call `train([...trainingText], 2, 1)` starts with individual Unicode code points, allows at most two rounds, and accepts pairs that occur at least once. In each round, training counts the current neighbors, saves the winning pair as a rule, and merges it before counting again. Training can stop early if there is no pair or the highest count is below the minimum.

In `banana`, `a,n` and `n,a` both appear twice. The first of these is `a,n`, so it wins and produces `["b", "an", "an", "a"]`. The remaining pairs each occur once, so the first pair, `b,an`, wins the second round and produces `["ban", "an", "a"]`. The example takes just `rules` from the training result and replays them on the training text to show both rounds.

## Building the vocabulary

`[...new Set(trainingText)]` collects the distinct starting characters in first-appearance order, giving `["b", "a", "n"]`. The loop splits each rule at the comma and appends the joined piece. The rule `a,n` adds `an`, and `b,an` adds `ban`. Keeping the starting characters and the intermediate pieces lets the encoder use them when a later rule does not match.

The array index is the token ID. `vocabulary.map((token, id) => [token, id])` builds pairs of tokens and indexes, and `new Map(...)` uses those pairs to build `tokenToId`. This gives us lookup in both directions: `tokenToId.get('ban')` returns `4`, and `vocabulary[4]` returns `'ban'`.

## Encoding and decoding

`encode(text)` starts with one token per code point in the input and applies the learned rules in order. The second rule can use `an` because the first rule creates it. After the merges, `tokens.map(token => tokenToId.get(token))` replaces each token with its integer ID. For `banana`, the pieces `["ban", "an", "a"]` become `[4, 3, 1]`.

`decode(ids)` looks up each ID in the vocabulary array and joins the pieces with an empty separator. For `[4, 3, 1]`, that gives `"ban" + "an" + "a"`, restoring `banana`.

Training runs once per script execution. Each call to `encode()` reuses the same rules and ID assignments, so the same piece always has the same ID. For example, `anan` becomes two `an` tokens and encodes as `[3, 3]`, even though training used `banana`.

## Our encoding example

Source [examples/encoding.js](examples/encoding.js)

```js
import { train, merge } from './bpe.js'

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
```

Run the example from the repository root with Deno.

```sh
deno run examples/encoding.js
```

```text
learned rules [ "a,n", "b,an" ]
original [ "b", "a", "n", "a", "n", "a" ]
a,n [ "b", "an", "an", "a" ]
b,an [ "ban", "an", "a" ]
vocabulary [ "b", "a", "n", "an", "ban" ]
tokenToId Map(5) { "b" => 0, "a" => 1, "n" => 2, "an" => 3, "ban" => 4 }
banana [ 4, 3, 1 ] banana
ban [ 4 ] ban
anan [ 3, 3 ] anan
nana [ 2, 3, 1 ] nana
```

No Deno permissions are required.

## Simplifications and limitations

- **Unknown characters.** The initial vocabulary contains only characters from the training text. For example, encoding `bat` produces `[0, 1, undefined]` because the lookup for `t` fails. Decoding those values gives `ba` because `join('')` treats the missing entry as an empty string.
- **Comma-separated pair keys.** Joining two tokens with a comma works for this example. If a token itself contains a comma, the key can be ambiguous and `split(',')` may recover the wrong pieces.
- **Characters as starting tokens.** Our example spreads text into Unicode code points and merges strings. Byte-level BPE starts from UTF-8 bytes and can include all 256 byte values in its starting vocabulary, so it can represent text containing characters absent from the training text.
- **In-memory training.** The script learns its rules and builds the vocabulary on each run. Both are kept in memory and shared by the four calls to `encode()`.

## Next chapter

In [Chapter 5: Vectors and Matrices](vectors.md), we will learn how to work with lists and grids of numbers before using them to represent tokens inside a model.

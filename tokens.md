# 2. Tokenization

[Back to README](README.md)

In [Characters and Bytes](bytes.md), we represented text as UTF-8 bytes. A tokenizer can learn to group neighboring pieces of text into larger tokens. In this chapter, we start with the characters in `banana` and repeatedly merge the most frequent adjacent pair. This is a simplified version of byte pair encoding (BPE) training.

```js
const tokens = [...'banana']
// [ "b", "a", "n", "a", "n", "a" ]
```

Spreading the string gives us one string per Unicode code point. After a merge, a token can contain several code points.

## Finding adjacent pairs

`pairs(tokens)` lists every pair of neighboring tokens in order.

```js
function pairs(tokens) {
    const result = []

    for (let i = 0; i < tokens.length - 1; i++) {
        result.push([tokens[i], tokens[i + 1]])
    }

    return result
}
```

The loop uses array indexes to read the current token and the one immediately after it. It stops before the last token because that token has no right-hand neighbor. Each call to `push()` appends a two-element array. The window moves by one position, so pairs can overlap.

For `pairs([...'banana'])`, the result is `[["b", "a"], ["a", "n"], ["n", "a"], ["a", "n"], ["n", "a"]]`.

## Counting adjacent pairs

`countPairs(tokens)` counts how many times each ordered pair appears.

```js
function countPairs(tokens) {
    const counts = new Map()

    for (const pair of pairs(tokens)) {
        const key = pair.join(',')
        counts.set(key, (counts.get(key) ?? 0) + 1)
    }

    return counts
}
```

A `for...of` loop visits the pairs produced by `pairs()`. The `join(',')` call gives equal pairs the same string key in the `Map`. The `??` operator supplies zero when `get()` returns `undefined` for a new key. Then `set()` stores the incremented count. This key format assumes the tokens themselves contain no commas.

For `countPairs([...'banana'])`, the result is `Map(3) { "b,a" => 1, "a,n" => 2, "n,a" => 2 }`.

## Choosing the most frequent pair

`bestPair(counts)` returns the key of the pair with the highest count.

```js
function bestPair(counts) {
    let best
    let max = 0

    for (const [pair, count] of counts) {
        if (count > max) {
            best = pair
            max = count
        }
    }

    return best
}
```

Iterating over a `Map` yields entries in insertion order. Array destructuring in `const [pair, count]` gives each part of the entry a name. The function replaces its current choice only when it sees a strictly higher count. If the map is empty, `best` keeps its initial value of `undefined`.

For `bestPair(countPairs([...'banana']))`, both `"a,n"` and `"n,a"` have a count of two. The function returns `"a,n"` because it was added to the map first.

## Merging the selected pair

`merge(tokens, pair)` replaces each non-overlapping occurrence of the selected pair with a single token.

```js
function merge(tokens, pair) {
    const [a, b] = pair.split(',')
    const result = []

    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] === a && tokens[i + 1] === b) {
            result.push(a + b)
            i++
        } else {
            result.push(tokens[i])
        }
    }

    return result
}
```

`split(',')` and array destructuring recover the two original tokens from the key. The `&&` operator requires both comparisons to succeed. On a match, `a + b` concatenates the strings, and the extra `i++` skips the second token because the merge already consumed it. The function copies unmatched tokens into the new array and leaves the input array intact.

For `merge([...'banana'], 'a,n')`, the result is `["b", "an", "an", "a"]`.

## Training over several steps

`train(tokens, steps, minCount = 2)` repeats the counting, selection, and merging process and records the rules it learns.

```js
function train(tokens, steps, minCount = 2) {
    const rules = []

    for (let i = 0; i < steps; i++) {
        const counts = countPairs(tokens)
        const best = bestPair(counts)

        if (best === undefined || counts.get(best) < minCount) break

        rules.push(best)
        tokens = merge(tokens, best)
        console.log(best, tokens)
    }

    return { tokens, rules }
}
```

The function starts with an empty `rules` array. In each round, `countPairs()` calls `pairs()` to count the current neighbors, and `bestPair()` picks the most frequent pair. If there is no pair or its count is below `minCount`, `break` exits the loop. JavaScript's `||` operator skips the count lookup when `best` is `undefined`. A count equal to `minCount` is enough to merge.

For each successful round, `rules.push(best)` saves the selected pair key. Then `merge()` builds a new array, and the assignment to `tokens` makes that array the input for the next round. The log shows the selected rule and the updated tokens. Counting again matters because a token created in one round can become part of a larger token in a later round.

The function returns `{ tokens, rules }`. This is JavaScript's object property shorthand for `{ tokens: tokens, rules: rules }`. The caller can read the final sequence through `trained.tokens` and the rules through `trained.rules`. The rules are stored in the order they were learned, so later code can apply them in that order.

### Hyperparameters

A hyperparameter is a setting we choose before training. Here, `steps` sets the maximum number of merge rounds, and `minCount` sets how often a pair must occur in the current sequence before it can be merged. The default parameter syntax `minCount = 2` uses two when the third argument is omitted.

For `train([...'banana'], 5)`, the default threshold permits the first merge and then stops because each remaining pair occurs once. The returned object is `{ tokens: ["b", "an", "an", "a"], rules: ["a,n"] }`.

With `train([...'banana'], 5, 1)`, the example can keep merging until a single token remains.

| Training step | Selected pair | Resulting tokens | Remaining token count |
|---|---|---|---:|
| Start | | `["b", "a", "n", "a", "n", "a"]` | 6 |
| 1 | `a,n` | `["b", "an", "an", "a"]` | 4 |
| 2 | `b,an` | `["ban", "an", "a"]` | 3 |
| 3 | `ban,an` | `["banan", "a"]` | 2 |
| 4 | `banan,a` | `["banana"]` | 1 |
| 5 (stops) | No pair | `["banana"]` | 1 |

That run returns `{ tokens: ["banana"], rules: ["a,n", "b,an", "ban,an", "banan,a"] }`.

## Training on several words

The script uses `walking walked walker talking talked talker`. Spreading the full string makes 41 starting tokens, including five spaces. The pair `"a,l"` occurs six times and wins the first round. The next round merges `"al,k"` to make `"alk"`, a piece shared by all six words.

Spaces follow the same rules as letters. The pair `" ,t"` occurs three times and merges into `" t"`, with the leading space preserved. With a threshold of two, `" t"` can later merge with `"alke"` to make `" talke"`. The script treats the training text as one sequence, so a token can also span multiple words.

Each run below starts with the same 41 tokens and allows up to 15 merges.

| `minCount` | Merges learned | Tokens remaining | Example resulting token | Why training stops |
|---:|---:|---:|---|---|
| 1 | 15 | 7 | `"walking walked walker"` | Reaches the step limit |
| 2 | 10 | 12 | `" talke"` | The best remaining pair occurs once |
| 3 | 4 | 24 | `" t"` | The best remaining pair occurs twice |

A pair that occurs once can produce a piece specific to one place in the training text. For example, `"walking walked walker"` saves tokens in this run, but it is useful only where that exact phrase appears. With a limited number of merge steps, requiring repeated pairs helps spend those steps on pieces that already recur in the training text.

## Our tokenization example

Source [examples/tokens.js](examples/tokens.js)

Run the example from the repository root with Deno.

```sh
deno run examples/tokens.js
```

The script shows the initial pairs, their counts, and the first merge. Then it starts training from the original sequence with `train(tokens, 15, 3)`.

```text
text walking walked walker talking talked talker
tokens [
  "w", "a", "l", "k", "i", "n", "g",
  " ", "w", "a", "l", "k", "e", "d",
  " ", "w", "a", "l", "k", "e", "r",
  " ", "t", "a", "l", "k", "i", "n",
  "g", " ", "t", "a", "l", "k", "e",
  "d", " ", "t", "a", "l", "k", "e",
  "r"
]
pairs [
  [ "w", "a" ], [ "a", "l" ], [ "l", "k" ],
  [ "k", "i" ], [ "i", "n" ], [ "n", "g" ],
  [ "g", " " ], [ " ", "w" ], [ "w", "a" ],
  [ "a", "l" ], [ "l", "k" ], [ "k", "e" ],
  [ "e", "d" ], [ "d", " " ], [ " ", "w" ],
  [ "w", "a" ], [ "a", "l" ], [ "l", "k" ],
  [ "k", "e" ], [ "e", "r" ], [ "r", " " ],
  [ " ", "t" ], [ "t", "a" ], [ "a", "l" ],
  [ "l", "k" ], [ "k", "i" ], [ "i", "n" ],
  [ "n", "g" ], [ "g", " " ], [ " ", "t" ],
  [ "t", "a" ], [ "a", "l" ], [ "l", "k" ],
  [ "k", "e" ], [ "e", "d" ], [ "d", " " ],
  [ " ", "t" ], [ "t", "a" ], [ "a", "l" ],
  [ "l", "k" ], [ "k", "e" ], [ "e", "r" ]
]
counts Map(15) {
  "w,a" => 3,
  "a,l" => 6,
  "l,k" => 6,
  "k,i" => 2,
  "i,n" => 2,
  "n,g" => 2,
  "g, " => 2,
  " ,w" => 2,
  "k,e" => 4,
  "e,d" => 2,
  "d, " => 2,
  "e,r" => 2,
  "r, " => 1,
  " ,t" => 3,
  "t,a" => 3
}
best a,l
merged [
  "w",  "al", "k", "i", "n", "g",  " ",
  "w",  "al", "k", "e", "d", " ",  "w",
  "al", "k",  "e", "r", " ", "t",  "al",
  "k",  "i",  "n", "g", " ", "t",  "al",
  "k",  "e",  "d", " ", "t", "al", "k",
  "e",  "r"
]
train start
a,l [
  "w",  "al", "k", "i", "n", "g",  " ",
  "w",  "al", "k", "e", "d", " ",  "w",
  "al", "k",  "e", "r", " ", "t",  "al",
  "k",  "i",  "n", "g", " ", "t",  "al",
  "k",  "e",  "d", " ", "t", "al", "k",
  "e",  "r"
]
al,k [
  "w", "alk", "i",   "n",   "g",
  " ", "w",   "alk", "e",   "d",
  " ", "w",   "alk", "e",   "r",
  " ", "t",   "alk", "i",   "n",
  "g", " ",   "t",   "alk", "e",
  "d", " ",   "t",   "alk", "e",
  "r"
]
alk,e [
  "w", "alk",  "i", "n",
  "g", " ",    "w", "alke",
  "d", " ",    "w", "alke",
  "r", " ",    "t", "alk",
  "i", "n",    "g", " ",
  "t", "alke", "d", " ",
  "t", "alke", "r"
]
 ,t [
  "w", "alk", "i",    "n",
  "g", " ",   "w",    "alke",
  "d", " ",   "w",    "alke",
  "r", " t",  "alk",  "i",
  "n", "g",   " t",   "alke",
  "d", " t",  "alke", "r"
]
trained tokens [
  "w", "alk", "i",    "n",
  "g", " ",   "w",    "alke",
  "d", " ",   "w",    "alke",
  "r", " t",  "alk",  "i",
  "n", "g",   " t",   "alke",
  "d", " t",  "alke", "r"
]
learned rules [ "a,l", "al,k", "alk,e", " ,t" ]
```

No Deno permissions are required.

## How this relates to BPE

The five functions implement the core BPE training loop. They find adjacent pairs, count them, choose the most frequent eligible pair, merge it, and repeat. Our example starts from character strings. A byte-based tokenizer starts from UTF-8 bytes and uses integer IDs to represent vocabulary entries. The script now returns the ordered merge rules and the final training tokens. Encoding and decoding are later steps.

## Next chapter

In [Vocabulary and Token IDs](vocabulary.md), we will see how a vocabulary gives each token an integer ID and lets a model work with sequences of numbers.

# 6. Embeddings

[Back to README](README.md)

In [Encoding and Decoding](encoding.md), we gave each token an integer ID. An ID identifies a token, but its numerical value carries no information about the token's meaning. For example, the fact that `ban` has ID 4 and `an` has ID 3 tells us only where they sit in the vocabulary. A neural network needs numerical features it can combine with weights. An **embedding** gives each token a vector of those features.

## Looking up embedding vectors

An embedding matrix has one row per vocabulary entry. The row index is the token ID. Our matrix has five rows because the vocabulary has five tokens, and three columns because each embedding has three components. **Vocabulary size** counts the tokens we can look up. **Embedding dimensions** count the numbers we retrieve for each token.

`embed(ids, matrix)` uses `ids.map(id => matrix[id])`. For each ID, the callback returns an entire row. The returned array collects those vectors in input order. Chapter 4 encoded `banana` as `[4, 3, 1]`, corresponding to `["ban", "an", "a"]`. This example supplies those IDs directly and retrieves rows 4, 3, and 1.

| Token | ID | Fixed embedding |
|---|---:|---|
| `ban` | 4 | `[0.7, 0.2, -0.5]` |
| `an` | 3 | `[0.3, 0.6, 0.2]` |
| `a` | 1 | `[0.5, -0.3, 0.7]` |

The result is a 3 × 3 matrix, with one row per token in the input. The fixed values are invented for this demonstration.

## Initializing embeddings with random numbers

`randomVector(dimensions)` calls `Array.from({ length: dimensions }, callback)`. The first argument is an array-like object. Its `length` tells JavaScript how many entries to create. The callback runs once per position and supplies that entry's value. It takes no parameters here because every position uses the same sampling procedure.

`Math.random()` produces a number in `[0, 1)`. Multiplying by two stretches the interval to `[0, 2)`, and subtracting one shifts it to `[-1, 1)`. The square bracket includes the lower endpoint, and the parenthesis excludes the upper endpoint.

`randomMatrix(rows, columns)` uses `Array.from()` again. This time `length: rows` sets the number of rows, and each callback calls `randomVector(columns)` for a fresh row with the requested number of components. The example creates this matrix once and uses it for both lookups.

The earlier tokenizer encodes `anan` as `[3, 3]`. Looking up ID 3 twice retrieves the same row of `randomEmbeddings` both times. The lookup does not generate fresh numbers. These random embeddings have not been trained. Real language models learn embedding values by adjusting them during training.

## Comparing vectors with a dot product

As in [Vectors and Matrices](vectors.md), `dot(a, b)` multiplies entries at the same index and adds the products. The loop accumulates them in `sum`. For the fixed vectors named `a` and `an`, the dot product is approximately `0.11`, from `0.5 × 0.3 + (-0.3) × 0.6 + 0.7 × 0.2`.

The dot product reflects both direction and magnitude. For nonzero vectors, a positive result means the angle between them is less than 90 degrees, zero means they are perpendicular, and a negative result means the angle exceeds 90 degrees. Scaling a vector can change the dot product even when its direction stays the same.

## Finding a vector's magnitude

The **magnitude** is the geometric length of a vector. `magnitude(v)` calls `dot(v, v)` to add the squares of the components, then takes the square root with `Math.sqrt()`. In two dimensions this is the Pythagorean theorem. The components of `[3, 4]` form the two legs of a right triangle, so its magnitude is `√(3² + 4²) = 5`. Summing the squares works in higher dimensions too.

## Comparing directions with cosine similarity

`cosineSimilarity(a, b)` divides `dot(a, b)` by `magnitude(a) * magnitude(b)`. The result is the cosine of the angle between the vectors. It is 1 for the same direction, 0 for perpendicular directions, and −1 for opposite directions. Multiplying either vector by a positive constant multiplies both the numerator and the denominator by that constant, so it cancels. Cosine similarity therefore depends on direction and is independent of geometric length.

The final experiment makes this visible:

| Pair | Dot product | Cosine similarity | What the result shows |
|---|---:|---:|---|
| `x = [3, 4]`, `y = [6, 8]` | 50 | 1 | `y` is twice as long as `x` and points in the same direction. |
| `x = [3, 4]`, `z = [-4, 3]` | 0 | 0 | The products `3 × (-4)` and `4 × 3` cancel, so the vectors are perpendicular. |

## Our embeddings example

Source [examples/embeddings.js](examples/embeddings.js)

```js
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
```

Run from the repository root with Deno.

```sh
deno run examples/embeddings.js
```

The output below comes from one run. Random values will differ between runs. JavaScript's floating-point arithmetic can also introduce small rounding differences, such as printing `0.10999999999999999` for a result that is mathematically `0.11`.

```text
vocabulary [ "b", "a", "n", "an", "ban" ]
embeddings [
  [ 0.2, 0.8, -0.1 ],
  [ 0.5, -0.3, 0.7 ],
  [ -0.4, 0.1, 0.6 ],
  [ 0.3, 0.6, 0.2 ],
  [ 0.7, 0.2, -0.5 ]
]
vocabulary size 5
embedding dimensions 3
ids [ 4, 3, 1 ]
tokens [ "ban", "an", "a" ]
embedded [ [ 0.7, 0.2, -0.5 ], [ 0.3, 0.6, 0.2 ], [ 0.5, -0.3, 0.7 ] ]
random vector [ 0.6134153103433369, -0.7685421054882811, 0.014939695094280614 ]
random embeddings [
  [ 0.3291676634756775, -0.4316810949662744, 0.7439654453142011 ],
  [ -0.3110443018490079, -0.5374061730350754, -0.4450173449580477 ],
  [ 0.8133729336769817, 0.191516775284152, -0.9532028887578499 ],
  [ 0.9520587840504524, 0.28529896067741856, 0.26740441535359416 ],
  [ 0.30669884106136447, 0.8649729367216845, -0.04338664815445936 ]
]
random embedded [
  [ 0.30669884106136447, 0.8649729367216845, -0.04338664815445936 ],
  [ 0.9520587840504524, 0.28529896067741856, 0.26740441535359416 ],
  [ -0.3110443018490079, -0.5374061730350754, -0.4450173449580477 ]
]
anan embedded [
  [ 0.9520587840504524, 0.28529896067741856, 0.26740441535359416 ],
  [ 0.9520587840504524, 0.28529896067741856, 0.26740441535359416 ]
]
a [ 0.5, -0.3, 0.7 ]
an [ 0.3, 0.6, 0.2 ]
ban [ 0.7, 0.2, -0.5 ]
dot a, an 0.10999999999999999
dot a, ban -0.06
dot an, ban 0.22999999999999995
magnitude [3, 4] 5
magnitude a 0.9110433579144298
magnitude an 0.7
magnitude ban 0.8831760866327847
similarity a, an 0.1724866942695134
similarity a, ban -0.07457013045372175
similarity an, ban 0.37203388264751003
similarity a, a 1
dot x, y 50
similarity x, y 1
dot x, z 0
similarity x, z 0
```

No Deno permissions are required.

## Simplifications

The example assumes every token ID is a valid row index and that compared vectors have the same number of components. Cosine similarity also requires both vectors to have nonzero magnitude because it divides by the product of their magnitudes. Our random initialization samples each entry independently with `Math.random()` and uses a fixed range for every dimension.

## Next chapter

In [Chapter 7: A Single Neuron](neuron.md), we will use a dot product to combine inputs with weights, then add a bias and apply an activation function.

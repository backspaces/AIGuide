# 5. Vectors and Matrices

[Back to README](README.md)

In [Encoding and Decoding](encoding.md), we turned text into a sequence of token IDs. Now we will work with the lists and grids of numbers that a model uses to represent and transform information.

## Scalars, vectors and matrices

A **scalar** is a single number, such as `2`. A **vector** is an ordered list of numbers, such as `[3, 2]`. Its dimension is the number of entries. The example starts with two vectors, `a = [3, 2]` and `b = [1, 4]`, and prints `dimensions 2` using `a.length`.

A **matrix** arranges numbers into rows and columns. In JavaScript, we can represent it as an array of row arrays.

## Vector addition

`add(a, b)` adds entries at the same position. `a.map((value, i) => value + b[i])` visits each entry in `a` and uses its index `i` to find the corresponding entry in `b`. The result is a new vector. Adding `[3, 2]` and `[1, 4]` gives `[3 + 1, 2 + 4]`, or `[4, 6]`.

## Scalar multiplication

`scale(v, n)` multiplies every entry in `v` by the same scalar `n`. The callback `value => value * n` only needs the value, so it omits the index. Scaling `[3, 2]` by `2` gives `[6, 4]`.

## Dot product

`dot(a, b)` multiplies corresponding entries, then adds the products. The loop starts with `sum = 0` and uses `sum += a[i] * b[i]` to accumulate each product. The result is one number. For our vectors, it is `3 × 1 + 2 × 4 = 11`.

## Matrix dimensions and indexing

The example's matrix `m` is `[[1, 2, 3], [4, 5, 6]]`. Its dimensions are **2 × 3**, with rows first and columns second. `m.length` counts the rows, and `m[0].length` counts the columns by looking at the first row.

JavaScript indexes start at zero. `m[0]` is the first row, `[1, 2, 3]`, and `m[1]` is the second, `[4, 5, 6]`. In `m[1][2]`, the first index selects the second row and the second index selects its third entry, `6`.

These examples assume nonempty, rectangular matrices, so every row has the same number of entries. Vector addition and dot products require equal-length vectors. Matrix-vector multiplication requires one vector entry per matrix column. Matrix-matrix multiplication requires the left matrix's column count to equal the right matrix's row count. The functions assume these dimensions are compatible.

## Matrix-vector multiplication

`matVec(m, v)` computes one dot product per row of `m`. The callback in `m.map(row => dot(row, v))` returns one number for each row, so a matrix with two rows produces a vector with two entries. With `v = [1, 2, 3]`, the first row gives `1 × 1 + 2 × 2 + 3 × 3 = 14`, and the second gives `4 × 1 + 5 × 2 + 6 × 3 = 32`. The result is `[14, 32]`.

## Matrix transposition

`transpose(m)` turns the columns of its input into rows. The parameter `m` stands for whichever matrix we pass in. The demonstration passes `n = [[1, 2], [3, 4], [5, 6]]`, a 3 × 2 matrix.

Start by extracting its columns individually:

```js
n.map(row => row[0]) // [1, 3, 5]
n.map(row => row[1]) // [2, 4, 6]
```

The function creates these columns with two calls to `map()`.

- The **outer** call runs over `firstRow = m[0]`. Since the matrix is rectangular, the length of that row tells us how many columns there are. The callback `(_, i)` uses the index `i` as the column number. The first argument is the entry in the first row, and `_` is an ordinary parameter name that signals we leave that value unused.
- The **inner** call, `m.map(row => row[i])`, visits every row and takes the entry at column `i`. The resulting array is that entire column.

A `map()` callback can return an array for each element. Here the outer call collects one column array per index, so the columns become the rows of the result. Transposing `n` gives the 2 × 3 matrix `[[1, 3, 5], [2, 4, 6]]`.

The compact version does the same work. The full example gives the first row and each column a name so those steps are visible.

```js
function transpose(m) {
    return m[0].map((_, i) => m.map(row => row[i]))
}
```

## Matrix-matrix multiplication

Each entry in the product is the dot product of one row from the left matrix and one column from the right matrix. For a 2 × 3 matrix multiplied by a 3 × 2 matrix, each dot product uses three entries and the result has two rows and two columns.

`matMul(m, n)` first calls `transpose(n)` so the right matrix's columns are available as arrays.

- The **outer** call, `m.map(row => { ... })`, visits each row in the left matrix. Its callback returns a whole row of results.
- The **inner** call, `columns.map(col => dot(row, col))`, holds that left row fixed and computes one number for each right column. Those numbers form the result row.

For the first row `[1, 2, 3]`, the dot products with `[1, 3, 5]` and `[2, 4, 6]` are `22` and `28`. The second row gives `49` and `64`, so the product is `[[22, 28], [49, 64]]`.

## Our vectors and matrices example

Source [examples/vectors.js](examples/vectors.js)

```js
const a = [3, 2]
const b = [1, 4]

console.log('a', a)
console.log('b', b)
console.log('dimensions', a.length)

function add(a, b) {
    return a.map((value, i) => value + b[i])
}

console.log('add', add(a, b))

function scale(v, n) {
    return v.map(value => value * n)
}

console.log('scale', scale(a, 2))

function dot(a, b) {
    let sum = 0
    for (let i = 0; i < a.length; i++) {
        sum += a[i] * b[i]
    }
    return sum
}

console.log('dot', dot(a, b))

const m = [
    [1, 2, 3],
    [4, 5, 6],
]

console.log('matrix', m)
console.log('rows', m.length)
console.log('columns', m[0].length)

console.log('first row', m[0])
console.log('second row', m[1])
console.log('element', m[1][2])

function matVec(m, v) {
    return m.map(row => dot(row, v))
}

const v = [1, 2, 3]
console.log('vector', v)
console.log('matVec', matVec(m, v))

const n = [
    [1, 2],
    [3, 4],
    [5, 6],
]

function transpose(m) {
    const firstRow = m[0]

    return firstRow.map((_, i) => {
        const column = m.map(row => row[i])
        return column
    })
}

console.log('n', n)
console.log('transpose', transpose(n))

function matMul(m, n) {
    const columns = transpose(n)

    return m.map(row => {
        return columns.map(col => dot(row, col))
    })
}

console.log('matMul', matMul(m, n))

//
// const mm = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
//     [10, 11, 12],
// ]
// const nn = transpose(mm)
// console.log('mm', mm)
// console.log('transpose', nn)
```

Run the example from the repository root with Deno.

```sh
deno run examples/vectors.js
```

```text
a [ 3, 2 ]
b [ 1, 4 ]
dimensions 2
add [ 4, 6 ]
scale [ 6, 4 ]
dot 11
matrix [ [ 1, 2, 3 ], [ 4, 5, 6 ] ]
rows 2
columns 3
first row [ 1, 2, 3 ]
second row [ 4, 5, 6 ]
element 6
vector [ 1, 2, 3 ]
matVec [ 14, 32 ]
n [ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ] ]
transpose [ [ 1, 3, 5 ], [ 2, 4, 6 ] ]
matMul [ [ 22, 28 ], [ 49, 64 ] ]
```

No Deno permissions are required.

## Why this matters for neural networks

A dot product computes a weighted sum. A neuron can multiply each input by a weight and add the products before adding a bias and applying an activation. Putting several sets of weights into the rows of a matrix lets a matrix-vector product compute those weighted sums together. Matrix multiplication extends the same operation to several input vectors at once, such as the vectors for multiple tokens.

## Next chapter

In **Chapter 6: Embeddings**, we will use token IDs to look up vectors in a learned matrix and see how those vectors become inputs to a language model.

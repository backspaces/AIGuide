# 8. Neural Layers

[Back to README](README.md) · [Previous chapter: A Single Neuron](neuron.md)

In Chapter 7, one neuron turned a vector of inputs into one number. A layer gives several neurons the same input vector and collects their outputs.

## Giving multiple neurons the same inputs

The named imports at the top of the example bring two functions into scope from [lib/nn.js](lib/nn.js). The first experiment uses `neuron()` twice.

```js
const output1 = neuron(inputs, weights[0], biases[0])
const output2 = neuron(inputs, weights[1], biases[1])
const outputs = [output1, output2]
```

Both calls receive `inputs = [1, 2, 3]`. Each selects its own weight row and bias by index. The omitted activation defaults to ReLU.

| Neuron | Weighted sum | Add bias | ReLU output |
|---|---|---|---:|
| First | `1 × 0.2 + 2 × 0.5 + 3 × (−0.3) = 0.3` | `0.3 + 0.1` | 0.4 |
| Second | `1 × 0.4 + 2 × (−0.2) + 3 × 0.6 = 1.8` | `1.8 − 0.2` | 1.6 |

The script logs the input vector and collects the two outputs in order. Deno prints the second value as `1.5999999999999999` because decimal arithmetic is approximated in binary floating point. Diagrams use rounded values.

## Organizing weights and biases into a layer

The weight matrix has shape **2 × 3**, with one row for each of the two neurons and one column for each of the three inputs. The bias vector `[0.1, -0.2]` has length **2**, one entry per neuron. This is a dense layer because each neuron has a weight for every input.

![Three inputs connect to both neurons, which output 0.4 and approximately 1.6.](images/dense-layer.svg)

```js
const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]
```

| Value | Shape | Purpose |
|---|---|---|
| `inputs` | Vector of length 3 | Supplies the same three values to both neurons. |
| `weights` | 2 × 3 matrix | Gives each neuron one weight per input. |
| `biases` | Vector of length 2 | Adds one offset to each neuron's weighted sum before activation. |
| `outputs` | Vector of length 2 | Collects one activated value per neuron, in row order. |

Each row of the weight matrix is one neuron's weight vector. The row index also selects that neuron's bias and identifies its position in the layer's output vector.

| Neuron | Weight vector | Bias | Output (rounded) |
|---|---|---:|---:|
| Upper | `[0.2, 0.5, -0.3]` | 0.1 | 0.4 |
| Lower | `[0.4, -0.2, 0.6]` | −0.2 | 1.6 |

## Understanding the layer callback

```js
export function layer(inputs, weights, biases, activation = relu) {
    return weights.map((row, i) => {
        return neuron(inputs, row, biases[i], activation)
    })
}
```

`map()` calls the callback once for each weight row. Its first argument, `row`, holds the weights for that neuron. Its second, `i`, selects the matching bias. The callback closes over `inputs` and `activation`, so both are shared across the layer. Each call returns one number. The outer `return` gives back the array collected by `map()`. The log labeled `layer` matches the earlier `outputs` log.

## Complete example

Source [examples/layer.js](examples/layer.js)

```js
import { neuron, layer } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

console.log('inputs', inputs)
console.log('weights', weights)
console.log('biases', biases)

const output1 = neuron(inputs, weights[0], biases[0])
const output2 = neuron(inputs, weights[1], biases[1])

const outputs = [output1, output2]

console.log('outputs', outputs)

console.log('layer', layer(inputs, weights, biases))
```

Run from the repository root with Deno.

```sh
deno run examples/layer.js
```

```text
inputs [ 1, 2, 3 ]
weights [ [ 0.2, 0.5, -0.3 ], [ 0.4, -0.2, 0.6 ] ]
biases [ 0.1, -0.2 ]
outputs [ 0.4, 1.5999999999999999 ]
layer [ 0.4, 1.5999999999999999 ]
```

No Deno permissions are required.

## Next chapter

In [Chapter 9: Neural Networks](network.md), we will pass one layer's outputs to the next.

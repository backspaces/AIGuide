# 8. Neural Networks

[Back to README](README.md) · [Previous chapter: A Single Neuron](neuron.md)

In Chapter 7, one neuron turned a vector of inputs into one number. Here we run several neurons on the same inputs, then feed their outputs into another layer. Follow along with [examples/network.js](examples/network.js).

## Part 1: Building a Network

### 1. Giving multiple neurons the same inputs

The named imports at the top of the example bring three functions into scope from [lib/nn.js](lib/nn.js). The first experiment uses `neuron()` twice.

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

### 2. Organizing weights and biases into a layer

The weight matrix has shape **2 × 3**, with one row for each of the two neurons and one column for each of the three inputs. The bias vector `[0.1, -0.2]` has length **2**, one entry per neuron. This is a dense layer because each neuron has a weight for every input.

![Three inputs connect to both neurons, which output 0.4 and approximately 1.6.](images/dense-layer.svg)

### 3. Understanding the layer callback

```js
export function layer(inputs, weights, biases, activation = relu) {
    return weights.map((row, i) => {
        return neuron(inputs, row, biases[i], activation)
    })
}
```

`map()` calls the callback once for each weight row. Its first argument, `row`, holds the weights for that neuron. Its second, `i`, selects the matching bias. The callback closes over `inputs` and `activation`, so both are shared across the layer. Each call returns one number. The outer `return` gives back the array collected by `map()`. The log labeled `layer` matches the earlier `outputs` log.

### 4. Connecting two layers

The script declares `weights2 = [[0.3, 0.8]]` and `biases2 = [0.1]`. The second matrix is **1 × 2** and its bias vector has length **1**. The nested brackets keep the weights in matrix form even for a single neuron. The second layer has two inputs because the first layer returns two values.

```js
const layer1 = layer(inputs, weights, biases)
const layer2 = layer(layer1, weights2, biases2)
```

The second neuron layer computes `0.3 × 0.4 + 0.8 × 1.6 + 0.1 = 1.5`. ReLU passes the positive value through. The layer returns `[1.5]` because it returns an array even when it has one neuron.

![The handwritten network with the weights, biases, and outputs of all three neurons.](images/neural-network.svg)

![The same network with inputs x₁ through x₃, hidden outputs h₁ and h₂, and final output y.](images/neural-network-symbolic.svg)

In symbolic form, each hidden output `hᵢ` is ReLU applied to its weighted sum of `x₁`, `x₂`, and `x₃` plus its bias. The output `y` applies the same rule to `h₁` and `h₂`.

### 5. Representing a network as layer objects

```js
const layers = [
    { weights: weights, biases: biases },
    { weights: weights2, biases: biases2 },
]
```

Each object groups the parameters for one layer. On each side of a colon, the name on the left is the property and the expression on the right supplies its value. The array preserves execution order. An object can also supply an `activation` function. The two objects here omit it.

### 6. Running a forward pass

```js
export function network(inputs, layers) {
    for (const l of layers) {
        inputs = layer(inputs, l.weights, l.biases, l.activation)
    }
    return inputs
}
```

`for...of` visits each layer object `l` in order. The call reads its weight matrix and bias vector. For these objects, `l.activation` is `undefined`, which triggers the default ReLU in `layer()`. The assignment changes the local `inputs` binding to the newly returned array, so the next iteration receives the previous layer's outputs. After the last layer, `return inputs` gives the final vector. This computation is a **forward pass**, and the `network` log matches `layer2` at `[1.5]`.

### Complete example

Source [examples/network.js](examples/network.js)

```js
import { neuron, layer, network } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

console.log('inputs', inputs)

const output1 = neuron(inputs, weights[0], biases[0])
const output2 = neuron(inputs, weights[1], biases[1])

const outputs = [output1, output2]

console.log('outputs', outputs)

console.log('layer', layer(inputs, weights, biases))

const weights2 = [[0.3, 0.8]]

const biases2 = [0.1]

const layer1 = layer(inputs, weights, biases)
const layer2 = layer(layer1, weights2, biases2)

console.log('layer1', layer1)
console.log('layer2', layer2)

const layers = [
    { weights: weights, biases: biases },
    { weights: weights2, biases: biases2 },
]

console.log('network', network(inputs, layers))
```

Run from the repository root with Deno.

```sh
deno run examples/network.js
```

The handwritten network gives the same result each time.

```text
inputs [ 1, 2, 3 ]
outputs [ 0.4, 1.5999999999999999 ]
layer [ 0.4, 1.5999999999999999 ]
layer1 [ 0.4, 1.5999999999999999 ]
layer2 [ 1.5 ]
network [ 1.5 ]
```

## Part 2: Generating a Random Network

### 7. Creating a random layer

[examples/network-random.js](examples/network-random.js) defines its own input vector, `[1, 2, 3]`. It imports `randomLayer()` and `randomNetwork()` to create the layers, and `network()` and `layer()` to run them.

```js
export function randomLayer(inputs, neurons) {
    return {
        weights: randomMatrix(neurons, inputs),
        biases: Array(neurons).fill(0),
    }
}
```

Here `inputs` is a count. `randomLayer(3, 2)` asks for two neurons with three weights each. `randomMatrix(neurons, inputs)` takes the row count first, so it produces a **2 × 3** matrix. `Array(neurons).fill(0)` creates two bias entries, both zero. The script logs this standalone layer. Its weights are drawn independently from `[-1, 1)` and remain untrained.

### 8. Creating a complete random network

```js
export function randomNetwork(dimensions) {
    const layers = []

    for (let i = 0; i < dimensions.length - 1; i++) {
        layers.push(randomLayer(dimensions[i], dimensions[i + 1]))
    }

    return layers
}
```

Each consecutive pair supplies an input count and a neuron count. The loop stops one position before the end so that `i + 1` stays in range. `push()` appends each layer object. The example logs the dimensions, the returned array of layers, and the prediction.

![Three inputs feed a four-neuron layer, then a two-neuron layer, then a one-neuron output layer.](images/random-network.svg)

| Layer | Inputs | Neurons | Weight matrix | Weights | Bias vector length |
|---|---:|---:|---|---:|---:|
| 1 | 3 | 4 | 4 × 3 | 12 | 4 |
| 2 | 4 | 2 | 2 × 4 | 8 | 2 |
| 3 | 2 | 1 | 1 × 2 | 2 | 1 |

The leading `3` counts input values. The layers contain `4 + 2 + 1 = 7` neurons, `12 + 8 + 2 = 22` weights, and seven biases. Together the weights and biases make **29 parameters**, including the biases initialized to zero.

### 9. Examining intermediate outputs

```js
let values = inputs

for (const l of randomLayers) {
    values = layer(values, l.weights, l.biases)
    console.log('layer output', values)
}
```

`let` lets the loop replace `values` with each layer's output. This repeats the forward pass over the same sampled layers and prints the vectors of lengths 4, 2, and 1. The final `layer output` matches `random output`. This loop omits the activation argument because the random layers use the default ReLU.

![Input and intermediate activations from the same Deno run shown below, rounded for display.](images/network-forward-pass.svg)

A random weight row can produce a negative or zero dot product. A zero bias leaves that value as it is, so ReLU outputs zero. If an entire layer returns zeros, the next zero-bias layer also returns zeros because every product in its dot products is zero. A zero can also appear at the final neuron even when earlier layers have positive outputs. These forward passes evaluate the weights without adjusting them.

### 10. How the reusable functions fit together

[lib/nn.js](lib/nn.js) provides both the functions that create parameters and the functions that execute a network. It imports `randomMatrix()` and `dot()` from [lib/math.js](lib/math.js).

During **creation**, `randomNetwork()` calls `randomLayer()` once per adjacent dimension pair. `randomLayer()` calls `randomMatrix()` for its weights. `randomMatrix()` calls `randomVector()` once per row, and that function draws each value. The layer creates its zero biases separately.

![Creation calls descend from randomNetwork to randomLayer, randomMatrix, and randomVector.](images/network-creation-hierarchy.svg)

During **execution**, `network()` calls `layer()` for each layer. The layer calls `neuron()` for each row. The neuron calls `dot()`, adds the bias, and calls its activation function. The example assumes the input lengths match the weight rows and each neuron has a bias.

![Execution calls descend from network to layer to neuron, which calls dot and the activation function.](images/network-execution-hierarchy.svg)

### Complete example

Source [examples/network-random.js](examples/network-random.js)

```js
import { layer, network, randomLayer, randomNetwork } from '../lib/nn.js'

const inputs = [1, 2, 3]

console.log('random layer', randomLayer(3, 2))

const dimensions = [3, 4, 2, 1]
const randomLayers = randomNetwork(dimensions)

console.log('dimensions', dimensions)
console.log('random network', randomLayers)
console.log('random output', network(inputs, randomLayers))

let values = inputs

for (const l of randomLayers) {
    values = layer(values, l.weights, l.biases)
    console.log('layer output', values)
}
```

Run from the repository root with Deno.

```sh
deno run examples/network-random.js
```

This output is from the run shown in the forward-pass diagram. Random weights and the outputs that depend on them vary between runs.

```text
random layer {
  weights: [
    [ -0.14584402535702856, -0.8383529438538591, -0.01865827331530956 ],
    [ 0.10731947107736173, 0.18394960270646865, 0.08541356833580194 ]
  ],
  biases: [ 0, 0 ]
}
dimensions [ 3, 4, 2, 1 ]
random network [
  {
    weights: [
      [ 0.04156603186908292, 0.3983741891161283, 0.4437096240612435 ],
      [
        0.0024929708695751174,
        0.4577023507422373,
        0.010554901166643038
      ],
      [ 0.9840528665446664, 0.9173861918023212, -0.8180568382116886 ],
      [
        0.16414393580777698,
        -0.42730495728771856,
        -0.4588955752547408
      ]
    ],
    biases: [ 0, 0, 0, 0 ]
  },
  {
    weights: [
      [
        0.708574894528637,
        -0.86378023219596,
        0.6478248380458207,
        0.2776279419072325
      ],
      [
        -0.5040912161245121,
        0.2552511953466434,
        0.8696115500701409,
        -0.6664157940234237
      ]
    ],
    biases: [ 0, 0 ]
  },
  {
    weights: [ [ -0.06677322807918795, 0.3352298997090153 ] ],
    biases: [ 0 ]
  }
]
random output [ 0 ]
layer output [ 2.16944328228507, 0.9495623758539788, 0.3646547355142431, 0 ]
layer output [ 0.9532322304084625, 0 ]
layer output [ 0 ]
```

No Deno permissions are required.

## Next chapter

In **Chapter 9: Loss Functions**, we will compare a prediction with a target and turn the difference into a number that measures how far off the prediction was.

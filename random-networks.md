# 10. Random Networks

[Back to README](README.md) · [Previous chapter: Neural Networks](network.md)

The earlier network used weights chosen by hand. Here we specify layer sizes and sample the initial weights before running a forward pass.

## Creating a random layer

[examples/random-networks.js](examples/random-networks.js) defines its own input vector, `[1, 2, 3]`. It imports `randomLayer()` and `randomNetwork()` to create the layers, and `network()` and `layer()` to run them.

```js
export function randomLayer(inputs, neurons) {
    return {
        weights: randomMatrix(neurons, inputs),
        biases: Array(neurons).fill(0),
    }
}
```

Here `inputs` is a count. `randomLayer(3, 2)` asks for two neurons with three weights each. `randomMatrix(neurons, inputs)` takes the row count first, so it produces a **2 × 3** matrix. `Array(neurons).fill(0)` creates two bias entries, both zero. The script logs this standalone layer. Its weights are drawn independently from `[-1, 1)` and remain untrained.

## Creating a complete random network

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

## Examining intermediate outputs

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

## How the reusable functions create a network

[lib/nn.js](lib/nn.js) provides both the functions that create parameters and the functions that execute a network. It imports `randomMatrix()` and `dot()` from [lib/math.js](lib/math.js).

During **creation**, `randomNetwork()` calls `randomLayer()` once per adjacent dimension pair. `randomLayer()` calls `randomMatrix()` for its weights. `randomMatrix()` calls `randomVector()` once per row, and that function draws each value. The layer creates its zero biases separately.

![Creation calls descend from randomNetwork to randomLayer, randomMatrix, and randomVector.](images/network-creation-hierarchy.svg)

## Complete example

Source [examples/random-networks.js](examples/random-networks.js)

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
deno run examples/random-networks.js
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

In [Chapter 11: Loss Functions](loss.md), we will compare a prediction with a target and turn the difference into a number that measures how far off the prediction was.

# 9. Neural Networks

[Back to README](README.md) · [Previous chapter: Neural Layers](layer.md)

In [Neural Layers](layer.md), two neurons shared an input vector. Here we use that same layer and feed its outputs into a second layer.

## Connecting two layers

The script declares `weights2 = [[0.3, 0.8]]` and `biases2 = [0.1]`. The second matrix is **1 × 2** and its bias vector has length **1**. The nested brackets keep the weights in matrix form even for a single neuron. The second layer has two inputs because the first layer returns two values.

```js
const layer1 = layer(inputs, weights, biases)
const layer2 = layer(layer1, weights2, biases2)
```

The second neuron layer computes `0.3 × 0.4 + 0.8 × 1.6 + 0.1 = 1.5`. ReLU passes the positive value through. The layer returns `[1.5]` because it returns an array even when it has one neuron.

![The handwritten network with the weights, biases, and outputs of all three neurons.](images/neural-network.svg)

![The same network with inputs x₁ through x₃, hidden outputs h₁ and h₂, and final output y.](images/neural-network-symbolic.svg)

In symbolic form, each hidden output `hᵢ` is ReLU applied to its weighted sum of `x₁`, `x₂`, and `x₃` plus its bias. The output `y` applies the same rule to `h₁` and `h₂`.

## Representing a network as layer objects

```js
const layers = [
    { weights: weights, biases: biases },
    { weights: weights2, biases: biases2 },
]
```

Each object groups the parameters for one layer. On each side of a colon, the name on the left is the property and the expression on the right supplies its value. The array preserves execution order. An object can also supply an `activation` function. The two objects here omit it.

## Running a forward pass

```js
export function network(inputs, layers) {
    for (const l of layers) {
        inputs = layer(inputs, l.weights, l.biases, l.activation)
    }
    return inputs
}
```

`for...of` visits each layer object `l` in order. The call reads its weight matrix and bias vector. For these objects, `l.activation` is `undefined`, which triggers the default ReLU in `layer()`. The assignment changes the local `inputs` binding to the newly returned array, so the next iteration receives the previous layer's outputs. After the last layer, `return inputs` gives the final vector. This computation is a **forward pass**, and the `network` log matches `layer2` at `[1.5]`.

## How the reusable functions execute a network

[lib/nn.js](lib/nn.js) imports `dot()` from [lib/math.js](lib/math.js).

During **execution**, `network()` calls `layer()` for each layer. The layer calls `neuron()` for each row. The neuron calls `dot()`, adds the bias, and calls its activation function. The example assumes the input lengths match the weight rows and each neuron has a bias.

![Execution calls descend from network to layer to neuron, which calls dot and the activation function.](images/network-execution-hierarchy.svg)

## Choosing Activation Functions

Each neuron computes its own weighted sum, adds its own bias, and applies the activation to that single value. In our implementation, all neurons in a layer share the same activation function. `layer()` passes the same function to each `neuron()` call, and each neuron applies it independently to its own result.

Different layers, including hidden layers, can use different activations. `network()` already passes each layer object's `activation` property to `layer()`. When that property is omitted, its value is `undefined`, so the layer uses its default, ReLU. We can make these choices in the layer objects using the existing [lib/nn.js](lib/nn.js) interface.

```js
const mixedLayers = [
    { weights: weights, biases: biases, activation: relu },
    { weights: weights2, biases: biases2, activation: sigmoid },
]

console.log('mixed activations', network(inputs, mixedLayers))
```

The first layer explicitly uses `relu`, so its outputs are the same as before. The output neuron receives the same values and uses the same weights and bias, so its pre-activation value is still `1.5`. ReLU passes that positive number through. Sigmoid instead computes `1 / (1 + Math.exp(-1.5))`, which gives `0.8175744761936437`.

The diagram shows a separate architecture to illustrate how hidden layers can also mix activations.

![Two inputs feed three hidden layers with 3 ReLU neurons, 3 Tanh neurons, and 2 ReLU neurons, then one Sigmoid output neuron.](images/mixed-activations.svg)

**Parameters** are the weights and biases. We set them by hand here, and a training algorithm learns them in a trained network. **Hyperparameters** include the number of layers, the number of neurons per layer, and the choice of activation functions. The designer generally chooses these settings before training.

## Complete example

Source [examples/network.js](examples/network.js)

```js
import { layer, network, relu, sigmoid } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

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

const mixedLayers = [
    { weights: weights, biases: biases, activation: relu },
    { weights: weights2, biases: biases2, activation: sigmoid },
]

console.log('mixed activations', network(inputs, mixedLayers))
```

Run from the repository root with Deno.

```sh
deno run examples/network.js
```

The handwritten network gives the same result each time.

```text
layer1 [ 0.4, 1.5999999999999999 ]
layer2 [ 1.5 ]
network [ 1.5 ]
mixed activations [ 0.8175744761936437 ]
```

No Deno permissions are required.

## Next chapter

In [Chapter 10: Random Networks](random-networks.md), we will create layers from their dimensions and inspect the outputs of a randomly initialized network.

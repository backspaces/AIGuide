# 7. A Single Neuron

[Back to README](README.md) · [Previous chapter: Embeddings](embeddings.md)

## The artificial neuron

In [Embeddings](embeddings.md), we represented each token as a vector. An artificial neuron takes a vector of **inputs**, gives each entry a **weight**, and uses a **bias** to shift their weighted sum. An **activation function** turns that shifted value into the neuron's output.

The idea loosely resembles a biological neuron receiving signals and responding to their combined effect. Our artificial neuron is a mathematical model of that basic idea.

```mermaid
flowchart LR
    I["Inputs and weights"] --> S["Weighted sum"]
    S --> Z["Add bias"]
    B["Bias"] --> Z
    Z --> A["Activation"]
    A --> O["Output"]
```

![A neuron combines weighted inputs, adds a bias, and applies an activation to produce an output.](images/neuron.svg)

## Weighted sum

The example imports `dot()` from [lib/math.js](lib/math.js). As in [Vectors and Matrices](vectors.md), the dot product multiplies corresponding entries and adds the products. With inputs `[1, 2, 3]` and weights `[0.2, 0.5, -0.3]`, the calculation is `1 × 0.2 + 2 × 0.5 + 3 × (-0.3) = 0.3`.

Increasing an input with a positive weight raises the sum. Increasing an input with a negative weight lowers it. Here, the third input contributes `-0.9` before we add the bias.

## Bias

The bias shifts the weighted sum by the same amount for every input. We call the value before activation `z`. In the first example, the bias is `0.1`, so `z = 0.3 + 0.1 = 0.4`. With ReLU, a positive bias lets a slightly negative weighted sum still produce a positive output.

## Activation functions

**Activation is the process of deciding how a neuron responds to its combined inputs.**

An activation function takes `z` and returns the neuron's output. A nonlinear activation lets a network combine layers to represent relationships that a single affine transformation cannot describe.

An **affine transformation** multiplies by weights and adds a bias. With no nonlinear activation between layers, the outputs of one affine transformation feed into another. For example, `w₂(w₁x + b₁) + b₂` expands to `(w₂w₁)x + (w₂b₁ + b₂)`. This is still a weight times the input plus a bias. The same reasoning holds with weight matrices, so adding more affine layers alone still gives one affine transformation.

![Comparison of linear and nonlinear responses, illustrating how nonlinear activation changes what layers can represent.](images/linear-nonlinear.svg)

## ReLU

ReLU is short for **rectified linear unit**. `Math.max(0, x)` returns the larger of zero and its input. It returns zero on the negative side and passes positive values through. The rule changes at zero, giving ReLU its nonlinearity.

| Input | ReLU output |
|---:|---:|
| −2 | 0 |
| 0 | 0 |
| 2 | 2 |

## Our first neuron function

The function computes the dot product, adds the bias, and applies an activation. The first three tests use the same weights and bias and omit the activation argument, so each uses ReLU. The values in this table are rounded to their mathematical results.

| Inputs | Weighted sum | z | ReLU output |
|---|---:|---:|---:|
| `[1, 2, 3]` | 0.3 | 0.4 | 0.4 |
| `[3, 2, 1]` | 1.3 | 1.4 | 1.4 |
| `[1, 2, 6]` | −0.6 | −0.5 | 0 |

In the third test, the larger third input increases the negative contribution. ReLU turns the resulting negative `z` into zero.

## Sigmoid and Tanh

**Sigmoid** computes `1 / (1 + Math.exp(-x))`. `Math.exp(-x)` calculates Euler's number `e` raised to `-x`. Mathematically, sigmoid approaches 0 for large negative inputs and 1 for large positive inputs. Its range is `(0, 1)`, and at zero it returns `0.5`.

**Tanh**, short for hyperbolic tangent, uses JavaScript's `Math.tanh(x)`. Its mathematical range is `(-1, 1)`, and it returns zero at zero. Both functions change smoothly and flatten as inputs move farther from zero.

| Input | ReLU | Sigmoid | Tanh |
|---:|---:|---:|---:|
| −2 | 0 | 0.1192 | −0.9640 |
| −1 | 0 | 0.2689 | −0.7616 |
| 0 | 0 | 0.5000 | 0.0000 |
| 1 | 1 | 0.7311 | 0.7616 |
| 2 | 2 | 0.8808 | 0.9640 |

![Graphs comparing the output curves of ReLU, sigmoid, and tanh.](images/activation-functions.svg)

## Passing functions as arguments

```js
function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}
```

JavaScript functions are values that can be passed as arguments. The default parameter `activation = relu` uses the ReLU function when the fourth argument is omitted or `undefined`. Passing `sigmoid` gives the neuron the function itself. Writing `sigmoid()` would call it immediately and pass its result. The body calls `activation(z)` after computing `z`, so the same neuron can use any activation that takes this number and returns an output.

The final three calls use the same `z` of `0.4` with explicit choices of ReLU, sigmoid, and tanh, producing about `0.4`, `0.5987`, and `0.3799`.

## Learning

We chose the weights and bias by hand. In a trained neural network, training adjusts those parameters to improve the network's predictions. The activation function is generally a design choice made when building the network.

## Our neuron example

Source [examples/neuron.js](examples/neuron.js)

```js
import { dot } from '../lib/math.js'

const inputs = [1, 2, 3]
const weights = [0.2, 0.5, -0.3]
const bias = 0.1

console.log('inputs', inputs)
console.log('weights', weights)
console.log('bias', bias)

const weightedSum = dot(inputs, weights)
console.log('weighted sum', weightedSum)

const z = weightedSum + bias
console.log('z', z)

function relu(x) {
    return Math.max(0, x)
}

console.log('relu(-2)', relu(-2))
console.log('relu(0)', relu(0))
console.log('relu(2)', relu(2))

console.log('neuron output', relu(z))

function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}

console.log('neuron 1', neuron([1, 2, 3], weights, bias))
console.log('neuron 2', neuron([3, 2, 1], weights, bias))
console.log('neuron 3', neuron([1, 2, 6], weights, bias))

function sigmoid(x) {
    return 1 / (1 + Math.exp(-x))
}

function tanh(x) {
    return Math.tanh(x)
}

console.log('x, relu, sigmoid, tanh')
for (const x of [-2, -1, 0, 1, 2]) {
    console.log(x, relu(x), sigmoid(x), tanh(x))
}

console.log('neuron relu', neuron(inputs, weights, bias, relu))
console.log('neuron sigmoid', neuron(inputs, weights, bias, sigmoid))
console.log('neuron tanh', neuron(inputs, weights, bias, tanh))
```

Run from the repository root with Deno.

```sh
deno run examples/neuron.js
```

```text
inputs [ 1, 2, 3 ]
weights [ 0.2, 0.5, -0.3 ]
bias 0.1
weighted sum 0.30000000000000004
z 0.4
relu(-2) 0
relu(0) 0
relu(2) 2
neuron output 0.4
neuron 1 0.4
neuron 2 1.4000000000000001
neuron 3 0
x, relu, sigmoid, tanh
-2 0 0.11920292202211755 -0.9640275800758169
-1 0 0.2689414213699951 -0.7615941559557649
0 0 0.5 0
1 1 0.7310585786300049 0.7615941559557649
2 2 0.8807970779778823 0.9640275800758169
neuron relu 0.4
neuron sigmoid 0.598687660112452
neuron tanh 0.3799489622552249
```

JavaScript stores numbers in binary floating point, so many decimal fractions are approximations. The extra digits in `0.30000000000000004` and `1.4000000000000001` come from rounding during the calculation. The tables use rounded values, and the output above shows exactly what Deno printed.

No Deno permissions are required.

## Next chapter

In [Chapter 8: Neural Layers](layer.md), we will give several neurons the same inputs and collect their outputs in a layer.

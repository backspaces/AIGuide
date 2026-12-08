# 11. Loss Functions

[Back to README](README.md) · [Previous chapter: Random Networks](random-networks.md)

A forward pass gives us a prediction. A **loss function** compares that prediction with the result we wanted, called the **target**, and gives us a number to minimize. In this chapter, we use loss to see how one weight affects the output of our handwritten network.

## 1. Squared error for one prediction

The example imports two loss functions from [lib/nn.js](lib/nn.js). The first takes one prediction and one target.

```js
export function squaredError(prediction, target) {
    return (prediction - target) ** 2
}
```

The expression in parentheses is the error. JavaScript's `** 2` squares it, so errors above and below the target both contribute positive loss. With prediction `3` and target `5`, the error is `-2` and the squared error is `4`. An exact match gives zero.

## 2. Varying predictions with a fixed target

The first loop keeps `target = 5` and runs `p` from 0 to 10, inclusive. The loss falls from 25 at prediction 0 to zero at 5, then rises back to 25 at 10. Predictions that are equally far from 5 have equal loss. For example, both 4 and 6 give a loss of 1. The squared error grows faster as the prediction moves farther from 5.

![The squared error parabola for predictions 0 through 10, with its minimum at the target of 5.](images/loss-prediction.svg)

## 3. Mean squared error for vectors

```js
export function meanSquaredError(predictions, targets) {
    let sum = 0

    for (let i = 0; i < predictions.length; i++) {
        sum += squaredError(predictions[i], targets[i])
    }

    return sum / predictions.length
}
```

At each index, the loop adds the squared error for that pair of values to `sum`. Dividing by the number of predictions gives the mean. For `[3, 7, 2]` and `[5, 6, 2]`, the errors are `[-2, 1, 0]`, so MSE is `(4 + 1 + 0) / 3 = 5 / 3`. The implementation assumes the vectors have equal, nonzero length, so every prediction has a target and the divisor is positive.

## 4. Evaluating the handwritten network

The script uses the original handwritten network from [Chapter 9](network.md), with default ReLU in both layers. The first layer has a 2 × 3 weight matrix and two biases. It takes `[1, 2, 3]` and gives approximately `[0.4, 1.6]`. The second layer has a 1 × 2 weight matrix and one bias. It produces `[1.5]`.

The target `desired` is `[2]`, a one-element vector to match the shape of the network output. With only one element, the mean is the single squared error, `(1.5 − 2)² = 0.25`.

![The handwritten network with inline weights and neuron biases, feeding its prediction of 1.5 and a target of 2 into mean squared error for a loss of 0.25.](images/network-loss.svg)

## 5. Changing one weight

The second weight in the output neuron's row starts at `0.8`. It controls how much the second hidden output contributes. The loop tests five values for that one weight. For each value it assigns the weight, runs the same input through the network again, and recomputes the loss.

`layers[1].weights[0][1]` selects the second layer, then the first neuron’s weight row, then the second entry in that row. We can write the assignment as three statements.

```js
const outputLayer = layers[1]
const outputWeights = outputLayer.weights[0]
outputWeights[1] = weight
```

The first two statements keep references to the existing object and array. They do not copy them. Assigning through `outputWeights` changes the same row that `network()` reads on its next forward pass.

| Weight | Prediction (rounded) | Loss (rounded) |
|---:|---:|---:|
| 0.8 | 1.50 | 0.25 |
| 0.9 | 1.66 | 0.1156 |
| 1.0 | 1.82 | 0.0324 |
| 1.1 | 1.98 | 0.0004 |
| 1.2 | 2.14 | 0.0196 |

The prediction is still below 2 at `1.1` and above 2 at `1.2`. Loss rises again after the prediction passes the target.

![Loss versus adjustable weight, marking the five tested values and the zero-loss minimum at 1.1125.](images/loss-weight.svg)

## 6. Calculating the exact weight

The first layer's outputs stay fixed at approximately `0.4` and `1.6`. Call the adjustable weight `w`. To get the desired positive output of `2`, the pre-activation value must also be `2`, since ReLU leaves positive numbers alone. Using the rounded first-layer values, we solve:

```text
2 = 0.4 × 0.3 + 1.6 × w + 0.1
2 = 0.22 + 1.6 × w
w = (2 − 0.22) / 1.6 = 1.1125
```

The script sets the weight to `1.1125` and runs the network again. Deno reports output `[2]` and loss `0`. This is the minimum possible squared error for this input and target.

Here we chose one weight to vary and solved for it by hand. During training, an algorithm uses loss to guide updates to the weights and biases. **Zero loss on this one example does not guarantee accurate predictions on other inputs.** We need to test other examples to see how well the network generalizes.

## Complete example

Source [examples/loss.js](examples/loss.js)

```js
import { network, squaredError, meanSquaredError } from '../lib/nn.js'

const prediction = 3
const target = 5

console.log('prediction', prediction)
console.log('target', target)
console.log('squared error', squaredError(prediction, target))

console.log('varying predictions')

for (let p = 0; p <= 10; p++) {
    console.log('prediction', p, 'loss', squaredError(p, target))
}

const predictions = [3, 7, 2]
const targets = [5, 6, 2]

console.log('predictions', predictions)
console.log('targets', targets)
console.log('mean squared error', meanSquaredError(predictions, targets))

const inputs = [1, 2, 3]

const layers = [
    {
        weights: [
            [0.2, 0.5, -0.3],
            [0.4, -0.2, 0.6],
        ],
        biases: [0.1, -0.2],
    },
    {
        weights: [[0.3, 0.8]],
        biases: [0.1],
    },
]

const output = network(inputs, layers)
const desired = [2]

console.log('network inputs', inputs)
console.log('network output', output)
console.log('desired output', desired)
console.log('network loss', meanSquaredError(output, desired))

console.log('varying a weight')

for (const weight of [0.8, 0.9, 1.0, 1.1, 1.2]) {
    layers[1].weights[0][1] = weight

    const output = network(inputs, layers)
    const loss = meanSquaredError(output, desired)

    console.log('weight', weight, 'output', output, 'loss', loss)
}

layers[1].weights[0][1] = 1.1125 // calculated optimal weight

const bestOutput = network(inputs, layers)

console.log('optimal weight', layers[1].weights[0][1])
console.log('optimal output', bestOutput)
console.log('optimal loss', meanSquaredError(bestOutput, desired))
```

Run from the repository root with Deno.

```sh
deno run examples/loss.js
```

```text
prediction 3
target 5
squared error 4
varying predictions
prediction 0 loss 25
prediction 1 loss 16
prediction 2 loss 9
prediction 3 loss 4
prediction 4 loss 1
prediction 5 loss 0
prediction 6 loss 1
prediction 7 loss 4
prediction 8 loss 9
prediction 9 loss 16
prediction 10 loss 25
predictions [ 3, 7, 2 ]
targets [ 5, 6, 2 ]
mean squared error 1.6666666666666667
network inputs [ 1, 2, 3 ]
network output [ 1.5 ]
desired output [ 2 ]
network loss 0.25
varying a weight
weight 0.8 output [ 1.5 ] loss 0.25
weight 0.9 output [ 1.6600000000000001 ] loss 0.1155999999999999
weight 1 output [ 1.8199999999999998 ] loss 0.03240000000000006
weight 1.1 output [ 1.98 ] loss 0.0004000000000000007
weight 1.2 output [ 2.1399999999999997 ] loss 0.01959999999999991
optimal weight 1.1125
optimal output [ 2 ]
optimal loss 0
```

JavaScript uses binary floating-point numbers. Values such as `0.1` and `0.9` are stored approximately, so intermediate results can appear as `1.6600000000000001` instead of `1.66`. The table rounds those values for readability. The MSE of `5 / 3` also has a repeating decimal expansion and prints as a finite approximation.

No Deno permissions are required.

## Next chapter

In **Chapter 12: Gradient Descent**, we will use the slope of the loss to decide which way to adjust a weight and take repeated steps toward lower loss.

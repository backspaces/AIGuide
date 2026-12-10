# 12. Gradient Descent

[Back to README](README.md) · [Previous chapter: Loss Functions](loss.md)

## What Are We Trying to Learn?

In the previous chapters, we built neural networks with inputs, weights, biases, hidden layers, and outputs. But how do we determine what the weights and biases should be?

The purpose of training a neural network is to find parameters that produce the desired outputs for given inputs. In a language model trained to predict the next token, the next token in the training text provides the target. Training adjusts the model's parameters to improve those predictions.

## Simplifying the Problem

We will use the neural network from [Chapter 11: Loss Functions](loss.md).

| Layer | Weights | Biases | Parameters |
|---|---:|---:|---:|
| Hidden layer | 6 | 2 | 8 |
| Output layer | 2 | 1 | 3 |
| Total | 8 | 3 | 11 |

We deliberately simplify the experiment by making three choices:

- Fixed inputs `[1, 2, 3]`
- An arbitrary desired output `[2]`
- One adjustable weight, initially `0.8`

The remaining ten parameters stay fixed.

![The initial network with the adjustable weight of 0.8 highlighted.](images/gradient-network.svg)

## Our Starting Point

```js
const inputs = [1, 2, 3]
const desired = [2]

const output = network(inputs, layers)
const loss = meanSquaredError(output, desired)
```

| Quantity | Value |
|---|---:|
| Adjustable weight | 0.8 |
| Hidden layer output (rounded) | `[0.4, 1.6]` |
| Network output | `[1.5]` |
| Desired output | `[2]` |
| Loss | 0.25 |

We chose the desired output of 2 to demonstrate learning. In Chapter 11, we calculated by hand that a weight of `1.1125` produces the desired output of 2, with zero loss. Can we discover this weight automatically?

## The Training Problem

We could modify any of the eight weights or three biases, or several of them together. The fundamental questions are:

- Which parameters should we change?
- In which direction should we change them?
- By how much should we change them?

Gradient descent uses the slope of the loss to guide these updates. We will adjust one parameter first. Later, we will extend the approach to multiple parameters and training examples.

## Three Important Concepts

- **Gradient** measures how sensitive the loss is to changes in the network's parameters. With one adjustable weight, it is the slope of the loss with respect to that weight.
- **Learning rate** controls how large a step we take when adjusting the parameters.
- **Backpropagation** efficiently calculates gradients throughout a neural network.

Our focus here is the gradient and the learning rate. The next chapter will introduce backpropagation.

## Estimating the gradient

Loss tells us how far the current output is from the desired value according to the loss function. Its derivative with respect to a weight tells us how quickly that loss changes when the weight changes. Loss is nonnegative here, while its derivative can be negative, zero, or positive. The sign of the derivative tells us which way to move locally to reduce the loss.

We can measure the local slope by changing the weight slightly and running another forward pass. This is a **forward finite difference**. If `L(w)` is the loss at weight `w`, we estimate its gradient with `(L(w + delta) − L(w)) / delta`. The numerator is the change in loss, and the denominator is the change in weight.

```js
const weight = layers[1].weights[0][1]
const delta = 0.001

layers[1].weights[0][1] = weight + delta

const newOutput = network(inputs, layers)
const newLoss = meanSquaredError(newOutput, desired)

const estimatedGradient = (newLoss - loss) / delta
```

At `0.8` the loss is `0.25`. The perturbed weight `0.801` gives output `1.5016` and loss `0.24840256`, rounded here. The estimated slope is `(0.24840256 − 0.25) / 0.001 = -1.59744`. The negative sign tells us that increasing the weight locally decreases the loss.

![Two nearby evaluations on the same loss curve, at weights 0.8 and 0.801.](images/gradient-estimate.svg)

## Taking the first step

```js
const learningRate = 0.1
const updatedWeight = weight - learningRate * estimatedGradient

layers[1].weights[0][1] = updatedWeight
```

We subtract the slope times the learning rate to move downhill. Subtracting `0.1 × (-1.59744)` from the **original** weight `0.8` gives `0.959744`. We assign that update over the temporary perturbed value. Another forward pass gives output `1.7555904` and loss approximately `0.05973605257214`.

## Repeating the update

The next loop repeats the same procedure ten times. At the start of each iteration it reads the current weight and evaluates the loss. It evaluates again after adding `delta`, estimates a new slope, and replaces the temporary weight with the updated value. Its log reports the weight and loss **before** that iteration's update. Thus its first logged `step 1` starts at the weight reached by the first manual update. After that update and ten more, the script prints the final weight and output.

![The initial point and the first five gradient descent updates, moving down the loss curve.](images/gradient-steps.svg)

## Choosing delta and the learning rate

`delta` controls how far apart the two loss evaluations are. For comparison, near the initial weight the output is approximately `0.22 + 1.6w`, so the exact local slope of `(0.22 + 1.6w − 2)²` at `0.8` is `-1.6`.

| Delta | Estimated slope at 0.8 (rounded) |
|---:|---:|
| 0.01 | −1.5744 |
| 0.001 | −1.59744 |

The smaller delta gives a better estimate here. If delta becomes excessively small, subtraction can lose precision because the losses are nearly equal, or adding delta can round back to the original weight.

The learning rate controls the size of the actual weight update. In the comparison below, each run resets the weight to `0.8` and uses `delta = 0.001`, loss tolerance `0.000001`, and at most 1,000 updates.

| Learning rate | Observed behavior | Updates | Final loss (approx.) |
|---:|---|---:|---:|
| 0.01 | Slow convergence | 149 | 9.97 × 10⁻⁷ |
| 0.1 | Steady convergence | 11 | 9.73 × 10⁻⁷ |
| 0.2 | Rapid convergence with small oscillations after the first overshoot | 3 | 6.29 × 10⁻⁷ |
| 0.4 | Growing oscillations, then a flat ReLU region | 1,000 | 4 |

At `0.2`, the first update overshoots the optimum at `1.1125`, and the next update moves back across it. At `0.4`, the swings grow and the search diverges from the optimum. At step 30 the output reaches zero, and the small forward perturbation also gives zero. The estimated slope is then zero and training stalls until the step cap. This is the behavior of this particular network and starting point.

![Weight versus update number for the first eight updates, or until stopping, for four learning rates.](images/gradient-learning-rates.svg)

## Extracting reusable functions

[lib/nn.js](lib/nn.js) exports `gradient()` and `gradientDescent()`. The [example](examples/gradient.js) keeps the manual steps above and then uses these helpers for automatic training. Their arguments group related values:

| Object | Properties | Role |
|---|---|---|
| `problem` | `inputs`, `layers`, `desired` | Data and network used to evaluate the loss. |
| `parameter` | `values`, `index` | The actual weight or bias array and the position to adjust. |
| `settings` | `delta`, `learningRate`, `tolerance`, `maxSteps` | The gradient estimate, update size, and stopping limits. |

```js
const problem = { inputs, layers, desired }
const parameter = { values: layers[1].weights[0], index: 1 }
```

The property shorthand in `problem` uses the variable names as keys. In `parameter`, `values` refers to the actual array inside the network. Writing `values[index]` changes what the next forward pass reads. The helper uses destructuring to pull properties from both objects into local variables.

```js
export function gradient(problem, parameter, delta) {
    const { inputs, layers, desired } = problem
    const { values, index } = parameter

    const value = values[index]

    const output = network(inputs, layers)
    const loss = meanSquaredError(output, desired)

    values[index] = value + delta

    const newOutput = network(inputs, layers)
    const newLoss = meanSquaredError(newOutput, desired)

    values[index] = value

    return (newLoss - loss) / delta
}
```

The function saves the selected value, runs the original and perturbed forward passes, and restores the value before returning the slope. The script verifies the restoration by printing `0.8` after calling the helper.

## Stopping automatically

```js
export function gradientDescent(problem, parameter, settings) {
    const { inputs, layers, desired } = problem
    const { values, index } = parameter
    const { delta, learningRate, tolerance, maxSteps } = settings

    for (let i = 0; i <= maxSteps; i++) {
        const output = network(inputs, layers)
        const loss = meanSquaredError(output, desired)

        console.log('step', i, 'value', values[index], 'loss', loss)

        if (loss <= tolerance || i === maxSteps) break

        const g = gradient(problem, parameter, delta)

        values[index] -= learningRate * g
    }
}
```

At step zero the loop prints the starting loss. Each iteration evaluates and logs the current state before deciding whether to update. The loop breaks when loss is at or below `tolerance` or when `i` reaches `maxSteps`. This permits at most `maxSteps` adjustments and still logs the loss after the last allowed update. The cap is needed because the loss might never meet the tolerance, as the learning rate of `0.4` showed.

```js
const settings = {
    delta: 0.001,
    learningRate: 0.1,
    tolerance: 0.000001,
    maxSteps: 1000,
}
```

## Training a weight and a bias

The script resets the weight to `0.8` before training it with the helper. After the weight run, it resets the weight to `0.8` again. The output bias is still `0.1`, so both experiments begin with the same network. For the second run, the script selects `{ values: layers[1].biases, index: 0 }` and calls the same functions with the same settings.

The weight multiplies the second hidden output, about `1.6`. Changing the bias adds directly to the output neuron's pre-activation value. With the original weights, increasing that bias from `0.1` to `0.6` raises the output by `0.5`, to `2`.

| Quantity | Weight experiment | Bias experiment |
|---|---:|---:|
| Initial parameter | 0.8 | 0.1 |
| Optimal parameter | 1.1125 | 0.6 |
| Learned parameter | 1.1118833801076893 | 0.5990053191603018 |
| Initial output | 1.5 | 1.5 |
| Desired output | 2 | 2 |
| Final output | 1.9990134081723028 | 1.9990053191603017 |
| Adjustments | 11 | 31 |
| Final loss | 9.733634344789514e-7 | 9.893899728629877e-7 |

Both runs stop when they meet the tolerance. The loss can meet it before the parameter reaches its exact optimum.

![Loss on a logarithmic scale for weight and bias training, with both finishing below the tolerance of 10 to the power of minus six.](images/gradient-training-loss.svg)

## Run the experiment

Source [examples/gradient.js](examples/gradient.js)

```sh
deno run examples/gradient.js
```

Selected lines from the Deno output, in order:

```text
inputs [ 1, 2, 3 ]
desired [ 2 ]
output [ 1.5 ]
loss 0.25
weight 0.8
new weight 0.801
new output [ 1.5016000000000003 ]
new loss 0.24840255999999974
gradient -1.5974400000002553
learning rate 0.1
updated weight 0.9597440000000256
updated output [ 1.7555904000000409 ]
updated loss 0.05973605257214003
repeated gradient descent
step 1 weight 0.9597440000000256 loss 0.05973605257214003
final weight 1.1118833801076893
final output [ 1.9990134081723028 ]
testing gradient function
parameter 0.8
training a weight
step 0 value 0.8 loss 0.25
step 11 value 1.1118833801076893 loss 9.733634344789514e-7
final weight 1.1118833801076893
final output [ 1.9990134081723028 ]
training a bias
step 0 value 0.1 loss 0.25
step 31 value 0.5990053191603018 loss 9.893899728629877e-7
final bias 0.5990053191603018
final output [ 1.9990053191603017 ]
```

The small extra digits arise because JavaScript stores numbers in binary floating point. The script prints these values directly, while the worked calculations round them for readability.

## Next chapter

We trained one parameter at a time on one example. A forward finite difference needs an additional network evaluation for each parameter perturbation, which becomes costly when there are many parameters. In [Chapter 13: Backpropagation](backprop.md), we will see how to compute gradients for all the network's parameters efficiently by working backward through its layers.

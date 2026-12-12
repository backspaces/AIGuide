# 13. Backpropagation

[Back to README](README.md) · [Previous chapter: Gradient Descent](gradient.md)

This chapter is a work in progress. We start with the derivative of one neuron's loss with respect to one weight.

## 1. From Gradient Descent to Backpropagation

- The **forward pass** calculates the network output and its loss.
- **Backpropagation** calculates gradients by working backward from the loss through the operations of the forward pass.
- **Gradient descent** uses those gradients to update parameters. It subtracts the learning rate times each gradient from its corresponding parameter.

In [Chapter 12](gradient.md), we evaluated the loss before and after a small parameter change and divided the difference by the step size. That finite difference approximates the slope. Here we differentiate the operations directly and use the chain rule to combine their derivatives. JavaScript evaluates the resulting formulas using the values from the forward pass.

## 2. Why Squared Error?

Let the signed error be `output - desired`. A negative value tells us the output is too low. If we sum signed errors, a low output and an equally high output can cancel even though both miss the desired value. Absolute and squared error both measure the size of the miss.

| Output | Signed error | Absolute error | Squared error |
|---:|---:|---:|---:|
| 0 | −2 | 2 | 4 |
| 1 | −1 | 1 | 1 |
| 2 | 0 | 0 | 0 |
| 3 | 1 | 1 | 1 |
| 4 | 2 | 2 | 4 |
| 5 | 3 | 3 | 9 |

With a desired value of `2`, the table shows three useful properties of squared error:

- **Nonnegative loss.** Squaring removes the sign, so errors on opposite sides cannot cancel.
- **Greater penalties for large errors.** Doubling the size of an error quadruples squared error. It only doubles absolute error.
- **A smooth derivative.** The derivative of squared error with respect to output is `2 * (output - desired)`. It approaches zero as the output approaches the desired value. Absolute error has constant slopes on either side and a corner with no derivative at the exact match.

![Absolute error forms a V and squared error forms a smooth parabola, both with zero loss at the desired output of 2.](images/squared-vs-absolute-error.svg)

[Chapter 11: Loss Functions](loss.md) shows how squared error compares network outputs with desired values.

## 3. Our Simplified Neuron

We deliberately omit the activation function. The output is the weighted input plus the bias, and the loss is squared error.

| Quantity | Value |
|---|---:|
| Input | 2 |
| Weight | 0.5 |
| Bias | 0.1 |
| Desired output | 2 |
| Output | `2 × 0.5 + 0.1 = 1.1` |
| Loss | `(1.1 − 2)² = 0.81` |

## 4. Understanding the Derivatives

A **partial derivative** measures how an expression changes as one variable varies while the other independent quantities stay fixed. This isolates the contribution of the variable we are differentiating with respect to. In the loss calculation, we vary the output and hold the desired value fixed. In the neuron's output calculation, we vary the weight and hold the input and bias fixed.

| Expression | With respect to | Derivative | Variable |
|---|---|---|---|
| `(output - desired) ** 2` | `output` | `2 * (output - desired)` | `lossGradient` |
| `input * weight + bias` | `weight` | `input` | `outputGradient` |
| `(input * weight + bias - desired) ** 2` | `weight` | `2 * (input * weight + bias - desired) * input` | `weightGradient` |

For the first row, the power rule brings down the exponent 2 and leaves one factor of `output - desired`. That difference has slope 1 with respect to output. At `1.1`, the loss derivative is `2 × (1.1 − 2) = −1.8`.

For the second row, treat `weight` as the horizontal variable `x` in `y = mx + b`. The input is the slope `m`, and the bias is the intercept `b`. The slope is therefore `input = 2`. The third row combines these two slopes.

## 5. The Chain Rule for Composite Functions

If `f(x) = h(g(x))`, then `f′(x) = h′(g(x)) * g′(x)`. First compute the inner result `g(x)`. Evaluate the outer derivative at that result, then multiply it by the inner derivative at `x`.

Here `x` stands for the weight. We can express the two functions and their derivatives in JavaScript:

```js
const input = 2
const bias = 0.1
const desired = 2

function g(x) {
    return input * x + bias
}

function h(output) {
    return (output - desired) ** 2
}

function f(x) {
    return h(g(x))
}

function dg(x) {
    return input
}

function dh(output) {
    return 2 * (output - desired)
}

function df(x) {
    return dh(g(x)) * dg(x)
}
```

`dg(x)` accepts the weight for symmetry with `g(x)`. Its result is constant because the output is linear in the weight.

Substituting the output formula into the loss gives the complete expression we differentiate with respect to weight:

```js
const loss = (input * weight + bias - desired) ** 2
```

The power rule gives `2 * (input * weight + bias - desired)`. The chain rule multiplies that by the slope of the inner expression with respect to weight, which is `input`. Substituting the already computed `output` simplifies the derivative to:

```js
2 * (output - desired) * input
```

Each **local derivative** describes one link. `lossGradient` describes how loss changes with output. `outputGradient` describes how output changes with weight. Their product is the **combined derivative** of loss with respect to weight.

```js
const weightGradient = lossGradient * outputGradient
```

![Forward calculation from weight 0.5 to output 1.1 and loss 0.81, with backward derivatives −1.8 and 2 combining to give −3.6.](images/chain-rule.svg)

## 6. Verifying the Chain Rule

The example computes `weightGradient` from the local derivatives, `−1.8 × 2 ≈ −3.6`. It also computes `directGradient` from the derivative of the full expression, `2 * (input * weight + bias - desired) * input`. The two calculations give the same value. The output below prints a close approximation because JavaScript stores numbers in binary floating point.

## 7. The Bias Gradient

In `output = input * weight + bias`, increasing the bias by any amount increases the output by that same amount. With input and weight fixed, the derivative of output with respect to bias is always 1. The example stores this local derivative in `outputBiasGradient`.

```js
const biasGradient = lossGradient * 1
```

The chain rule uses the same `lossGradient` of approximately −1.8 for both parameters. Multiplying it by the local slope for weight gives approximately −3.6. Multiplying it by the local slope for bias gives approximately −1.8.

## 8. Updating Both Parameters

Backpropagation computes the gradients. Gradient descent subtracts the learning rate times each gradient from its parameter. Both gradients here are negative, so both parameters increase.

```js
const learningRate = 0.05
const updatedWeight = weight - learningRate * weightGradient
const updatedBias = bias - learningRate * biasGradient
```

Both gradients describe the loss at the **same original weight and bias**. If we updated one parameter and then ran another forward pass to compute the other gradient, those gradients would describe different states. The script calculates both first, then runs a fresh forward pass with the updated pair.

| Quantity | Before | After (rounded) |
|---|---:|---:|
| Weight | 0.5 | 0.68 |
| Bias | 0.1 | 0.19 |
| Output | 1.1 | 1.55 |
| Loss | 0.81 | 0.2025 |

## 9. Repeated Training

The loop starts `w` and `b` from the original parameters. Each of its ten iterations has three stages:

1. **Forward pass.** Use the current `w` and `b` to compute the output and loss.
2. **Backpropagation.** Compute `lossGradient` from that output and multiply it by the local slopes for `w` and `b`.
3. **Gradient descent.** Apply both gradients with the same learning rate, `0.05`. The updated parameters carry over to the next iteration.

Each log is written before its iteration's update. Step 0 is the starting loss, and step 9 is the loss after nine updates. The loop makes the tenth update without logging another loss.

![The ten logged losses for the single neuron, decreasing from about 0.81 to 0.00000309 on a logarithmic scale.](images/backprop-single-loss.svg)

## 10. The Input Gradient

The expression `const output = input * weight + bias` has three local derivatives. For each row, we keep the other two quantities fixed.

| With respect to | Local derivative of output | Value at the original settings |
|---|---|---:|
| `weight` | `input` | 2 |
| `bias` | `1` | 1 |
| `input` | `weight` | 0.5 |

Each local derivative combines with the derivative of loss with respect to output:

```js
const weightGradient = lossGradient * input
const biasGradient = lossGradient * 1
const inputGradient = lossGradient * weight
```

The example reads the original weight and loss gradient for its final input-gradient calculation, giving approximately `-1.8 * 0.5 = -0.9`. Weight and bias gradients guide parameter updates. An input gradient carries information back to earlier neurons when that input came from another neuron. The original training input stays fixed.

## 11. Two Neurons in Sequence

[examples/backprop-network.js](examples/backprop-network.js) connects two of these simplified neurons. **The first neuron's output is the second neuron's input.**

| Calculation | Substitution | Result |
|---|---|---:|
| `output1 = input * weight1 + bias1` | `2 × 0.5 + 0.1` | 1.1 |
| `output2 = output1 * weight2 + bias2` | `1.1 × 0.8 + 0.2` | 1.08 |
| `loss = (output2 - desired) ** 2` | `(1.08 − 2)²` | 0.8464 |

![Input 2 flows through Neuron 1 and Neuron 2 to give outputs 1.1 and 1.08, followed by squared error of 0.8464.](images/backprop-network-forward.svg)

## 12. Why We Need Only One Loss

We have a desired value of 2 for the final output. The hidden neuron's output has no desired value of its own. To find out how the hidden neuron affects the final loss, substitute the formula for `output2` into the loss:

```js
const loss = (output1 * weight2 + bias2 - desired) ** 2
```

Differentiating with respect to `output1` gives `2 * (output1 * weight2 + bias2 - desired) * weight2`. The first factor, `2 * (output2 - desired)`, is already available as `lossGradient`. The second is the local slope of `output2` with respect to `output1`.

```js
const output1Gradient = lossGradient * weight2
```

Here that is `-1.84 * 0.8 = -1.472`. This one derivative tells us how changes in the hidden output affect the final loss, so the hidden neuron needs no separate loss.

> We specify what the network should accomplish, not how its individual neurons should accomplish it.

## 13. Backpropagation Through Both Neurons

Start at Neuron 2. Its output is 1.08, so the derivative of loss with respect to that output is `2 * (1.08 - 2) = -1.84`. Multiply by the local derivatives for its weight and bias. Also multiply by its weight to pass the gradient back to `output1`. At Neuron 1, use that incoming gradient, −1.472, and multiply by the local derivatives for its weight and bias.

| Parameter | Chain rule calculation | Gradient (rounded) |
|---|---|---:|
| `weight2` | `-1.84 * 1.1` | −2.024 |
| `bias2` | `-1.84 * 1` | −1.84 |
| `weight1` | `-1.472 * 2` | −2.944 |
| `bias1` | `-1.472 * 1` | −1.472 |

![Forward values move from input to loss, while loss gradients travel back through Neuron 2 and Neuron 1 to all four parameters.](images/backprop-network-gradients.svg)

## 14. Training the Two-Neuron Network

The first update subtracts `0.05` times the corresponding gradient from each original parameter. All four updates use values calculated from the same forward pass, including the original `weight2` when passing the gradient to Neuron 1. A new forward pass uses all four updated parameters.

| Parameter | Before | After (rounded) |
|---|---:|---:|
| Weight 1 | 0.5 | 0.6472 |
| Bias 1 | 0.1 | 0.1736 |
| Weight 2 | 0.8 | 0.9012 |
| Bias 2 | 0.2 | 0.292 |

| Output or loss | Before | After (rounded) |
|---|---:|---:|
| Output 1 | 1.1 | 1.468 |
| Output 2 | 1.08 | 1.6149616 |
| Loss | 0.8464 | 0.14825456947456 |

The repeated loop resets to the original four values. Each iteration computes both outputs and the final loss, works backward from Neuron 2 to Neuron 1, then applies all four gradients. As before, the ten loss logs show the values before each update. The final parameter logs follow the tenth update.

![The ten logged losses for two-neuron training, decreasing from about 0.8464 to about 10 to the power of minus 14.](images/backprop-network-loss.svg)

## 15. What We Have Accomplished

| Example | Gradient calculation | Parameters trained |
|---|---|---|
| [gradient.js](examples/gradient.js) | Numerical estimation | One at a time |
| [backprop.js](examples/backprop.js) | Backpropagation | Two together |
| [backprop-network.js](examples/backprop-network.js) | Backpropagation | Four together |

Both backpropagation examples deliberately omit activation functions. We write out the calculations for each neuron and parameter so the flow is visible before introducing arrays or reusable functions.

## Complete examples and Deno output

Run these commands from the repository root. No Deno permissions are required.

### backprop

Source [examples/backprop.js](examples/backprop.js)

```js
const input = 2
const weight = 0.5
const bias = 0.1
const desired = 2

// Forward pass
const output = input * weight + bias
const loss = (output - desired) ** 2

console.log('input', input)
console.log('weight', weight)
console.log('bias', bias)
console.log('desired', desired)
console.log('output', output)
console.log('loss', loss)

// Backward pass

// Derivative of (output - desired) ** 2
// with respect to output
const lossGradient = 2 * (output - desired)

// Derivative of input * weight + bias
// with respect to weight
const outputGradient = input

// Derivative of (input * weight + bias - desired) ** 2
// with respect to weight, using the chain rule
const weightGradient = lossGradient * outputGradient

console.log('loss gradient', lossGradient)
console.log('output gradient', outputGradient)
console.log('weight gradient', weightGradient)

// Verify using the derivative of the composite expression
const directGradient = 2 * (input * weight + bias - desired) * input

console.log('direct gradient', directGradient)

// Derivative of input * weight + bias
// with respect to bias
const outputBiasGradient = 1

// Derivative of (input * weight + bias - desired) ** 2
// with respect to bias, using the chain rule
const biasGradient = lossGradient * outputBiasGradient

console.log('output bias gradient', outputBiasGradient)
console.log('bias gradient', biasGradient)

// Gradient descent
const learningRate = 0.05

const updatedWeight = weight - learningRate * weightGradient
const updatedBias = bias - learningRate * biasGradient

// Another forward pass
const updatedOutput = input * updatedWeight + updatedBias
const updatedLoss = (updatedOutput - desired) ** 2

console.log('learning rate', learningRate)
console.log('updated weight', updatedWeight)
console.log('updated bias', updatedBias)
console.log('updated output', updatedOutput)
console.log('updated loss', updatedLoss)

console.log('repeated training')

let w = weight
let b = bias

for (let i = 0; i < 10; i++) {
    // Forward pass
    const output = input * w + b
    const loss = (output - desired) ** 2

    // Backpropagation
    const lossGradient = 2 * (output - desired)
    const weightGradient = lossGradient * input
    const biasGradient = lossGradient * 1

    console.log('step', i, 'weight', w, 'bias', b, 'loss', loss)

    // Gradient descent
    w -= learningRate * weightGradient
    b -= learningRate * biasGradient
}

// Derivative of input * weight + bias
// with respect to input
const outputInputGradient = weight

// Derivative of (input * weight + bias - desired) ** 2
// with respect to input, using the chain rule
const inputGradient = lossGradient * outputInputGradient

console.log('output input gradient', outputInputGradient)
console.log('input gradient', inputGradient)
```

```sh
deno run examples/backprop.js
```

```text
input 2
weight 0.5
bias 0.1
desired 2
output 1.1
loss 0.8099999999999998
loss gradient -1.7999999999999998
output gradient 2
weight gradient -3.5999999999999996
direct gradient -3.5999999999999996
output bias gradient 1
bias gradient -1.7999999999999998
learning rate 0.05
updated weight 0.6799999999999999
updated bias 0.19
updated output 1.5499999999999998
updated loss 0.20250000000000015
repeated training
step 0 weight 0.5 bias 0.1 loss 0.8099999999999998
step 1 weight 0.6799999999999999 bias 0.19 loss 0.20250000000000015
step 2 weight 0.77 bias 0.23500000000000001 loss 0.05062499999999994
step 3 weight 0.815 bias 0.2575 loss 0.01265625000000001
step 4 weight 0.8374999999999999 bias 0.26875 loss 0.003164062500000015
step 5 weight 0.8487499999999999 bias 0.274375 loss 0.00079101562500001
step 6 weight 0.8543749999999999 bias 0.2771875 loss 0.00019775390625000874
step 7 weight 0.8571875 bias 0.27859375000000003 loss 0.00004943847656250063
step 8 weight 0.85859375 bias 0.27929687500000006 loss 0.000012359619140624376
step 9 weight 0.8592968750000001 bias 0.27964843750000007 loss 0.0000030899047851553134
output input gradient 0.5
input gradient -0.8999999999999999
```

### backprop-network

Source [examples/backprop-network.js](examples/backprop-network.js)

```js
const input = 2
const desired = 2

const weight1 = 0.5
const bias1 = 0.1

const weight2 = 0.8
const bias2 = 0.2

// Forward pass
const output1 = input * weight1 + bias1
const output2 = output1 * weight2 + bias2

const loss = (output2 - desired) ** 2

console.log('input', input)
console.log('output1', output1)
console.log('output2', output2)
console.log('desired', desired)
console.log('loss', loss)

// Backpropagation through Neuron 2

// Derivative of loss with respect to output2
const lossGradient = 2 * (output2 - desired)

// Derivative of loss with respect to weight2
const weight2Gradient = lossGradient * output1

// Derivative of loss with respect to bias2
const bias2Gradient = lossGradient * 1

// Derivative of loss with respect to output1
const output1Gradient = lossGradient * weight2

console.log('loss gradient', lossGradient)
console.log('weight2 gradient', weight2Gradient)
console.log('bias2 gradient', bias2Gradient)
console.log('output1 gradient', output1Gradient)

// Backpropagation through Neuron 1

// Derivative of loss with respect to weight1
const weight1Gradient = output1Gradient * input

// Derivative of loss with respect to bias1
const bias1Gradient = output1Gradient * 1

console.log('weight1 gradient', weight1Gradient)
console.log('bias1 gradient', bias1Gradient)

// Gradient descent
const learningRate = 0.05

const updatedWeight1 = weight1 - learningRate * weight1Gradient
const updatedBias1 = bias1 - learningRate * bias1Gradient

const updatedWeight2 = weight2 - learningRate * weight2Gradient
const updatedBias2 = bias2 - learningRate * bias2Gradient

// Another forward pass
const updatedOutput1 = input * updatedWeight1 + updatedBias1
const updatedOutput2 = updatedOutput1 * updatedWeight2 + updatedBias2

const updatedLoss = (updatedOutput2 - desired) ** 2

console.log('learning rate', learningRate)
console.log('updated weight1', updatedWeight1)
console.log('updated bias1', updatedBias1)
console.log('updated weight2', updatedWeight2)
console.log('updated bias2', updatedBias2)
console.log('updated output1', updatedOutput1)
console.log('updated output2', updatedOutput2)
console.log('updated loss', updatedLoss)

console.log('repeated network training')

let w1 = weight1
let b1 = bias1
let w2 = weight2
let b2 = bias2

for (let i = 0; i < 10; i++) {
    // Forward pass
    const output1 = input * w1 + b1
    const output2 = output1 * w2 + b2
    const loss = (output2 - desired) ** 2

    // Backpropagation through Neuron 2
    const lossGradient = 2 * (output2 - desired)
    const weight2Gradient = lossGradient * output1
    const bias2Gradient = lossGradient * 1
    const output1Gradient = lossGradient * w2

    // Backpropagation through Neuron 1
    const weight1Gradient = output1Gradient * input
    const bias1Gradient = output1Gradient * 1

    console.log('step', i, 'output', output2, 'loss', loss)

    // Gradient descent
    w1 -= learningRate * weight1Gradient
    b1 -= learningRate * bias1Gradient
    w2 -= learningRate * weight2Gradient
    b2 -= learningRate * bias2Gradient
}

console.log('final weight1', w1)
console.log('final bias1', b1)
console.log('final weight2', w2)
console.log('final bias2', b2)
```

```sh
deno run examples/backprop-network.js
```

```text
input 2
output1 1.1
output2 1.08
desired 2
loss 0.8463999999999998
loss gradient -1.8399999999999999
weight2 gradient -2.024
bias2 gradient -1.8399999999999999
output1 gradient -1.472
weight1 gradient -2.944
bias1 gradient -1.472
learning rate 0.05
updated weight1 0.6472
updated bias1 0.1736
updated weight2 0.9012
updated bias2 0.29200000000000004
updated output1 1.468
updated output2 1.6149616
updated loss 0.14825456947456
repeated network training
step 0 output 1.08 loss 0.8463999999999998
step 1 output 1.6149616 loss 0.14825456947456
step 2 output 1.9026055651137768 loss 0.009485675946806778
step 3 output 1.9840004949644574 loss 0.0002559841613823528
step 4 output 1.9977657014192414 loss 0.000004992090147980034
step 5 output 1.9996972338194543 loss 9.166736008223102e-8
step 6 output 1.9999591483280161 loss 1.6688591038773705e-9
step 7 output 1.9999944911744825 loss 3.034715858259655e-11
step 8 output 1.9999992571963863 loss 5.517572085690652e-13
step 9 output 1.9999998998422894 loss 1.0031566986564555e-14
final weight1 0.7388751792832253
final bias1 0.2194375896416127
final weight2 0.9768501640795162
final bias2 0.34210166081418963
```

## Next section

In [Backpropagation Through Activation Functions](backprop-activation.md), we add the activation's local slope to the chain rule and compare three single-neuron updates.

## Next chapter

In **Chapter 14: Bigram Language Models**, we will use pairs of neighboring tokens to begin modeling what comes next.

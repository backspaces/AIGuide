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

### Complete example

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
```

Run from the repository root with Deno.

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
```

No Deno permissions are required.

# 13. Backpropagation Through Activation Functions

[Back to README](README.md) · [Previous section: Backpropagation](backprop.md)

This companion to [Chapter 13](backprop.md) adds an activation to the single-neuron experiment. That adds one local derivative to the backward pass.

## Preactivation z

The neuron first computes `z = input * weight + bias`. We call this weighted sum plus bias the **preactivation**, because it comes before the activation. The output is `activation(z)`, and the loss is `(output - desired) ** 2`. With input `2`, weight `-0.5`, and bias `0.1`, all three runs start at `z = -0.9`. The desired output is `0.8`.

## Three activation derivatives

The example starts by printing each activation and its derivative at −2, −1, 0, 1, and 2. Each derivative gives the local slope of the activation at that input. The functions and their derivatives live together in [lib/nn.js](lib/nn.js).

- **ReLU** returns zero on the negative side and passes positive values through. Its derivative is zero for negative inputs and one for positive inputs. At zero the slopes disagree, so ReLU is not differentiable there. Our code uses zero at that point. The ternary expression `x > 0 ? 1 : 0` returns one only when the test is true.

![ReLU and its derivative, with the derivative jumping from zero to one at z = 0. The filled point shows the code's choice at zero.](images/backprop-relu-derivative.svg)

- **Sigmoid** maps inputs into the interval from zero to one, with neither endpoint included mathematically. Its derivative is `s * (1 - s)`, where `s = sigmoid(x)`. For example, `sigmoid(0) = 0.5`, so the slope there is `0.25`. The slope approaches zero toward either end of the curve.

![Sigmoid and its derivative, which peaks at 0.25 at z = 0.](images/backprop-sigmoid-derivative.svg)

- **Tanh** maps inputs into the interval from minus one to one, with neither endpoint included mathematically. Its derivative is `1 - t * t`, where `t = tanh(x)`. At zero the output is zero and the slope is one. Far from zero the output approaches either endpoint and the slope approaches zero.

![Tanh and its derivative, which peaks at one at z = 0.](images/backprop-tanh-derivative.svg)

## One more step in the chain rule

We start with the same squared-error derivative as before, `2 * (output - desired)`. Now that derivative is with respect to the **activated output**. To get the derivative with respect to `z`, we multiply by the activation's local slope, evaluated at the original `z`.

```js
const lossGradient = 2 * (output - desired)
const activationGradient = activationDerivative(z)
const zGradient = lossGradient * activationGradient
const weightGradient = zGradient * input
const biasGradient = zGradient * 1
```

The last two multiplications follow from the local derivatives of `z`. Changing the weight changes `z` at a rate of `input`, and changing the bias changes it at a rate of one. With tanh, the loss gradient is approximately `-3.0326` and the activation slope is approximately `0.4869`, giving `zGradient ≈ -1.4766`.

![Forward values and backward derivatives for the tanh run.](images/backprop-activation-flow.svg)

## Selecting the activation

`activation` and `activationDerivative` hold functions. For the saved example they refer to `tanh` and `tanhDerivative`. We pass the function names without parentheses, then call them with `z` where needed. The `.name` property lets the example print which pair it used. When comparing activations, change both selections together so the backward pass uses the derivative of the function used in the forward pass.

## Comparing one gradient descent update

Each run uses weight `-0.5`, bias `0.1`, input `2`, desired output `0.8`, and learning rate `0.05`. Both parameter gradients are calculated from the original forward pass. The descent step subtracts the learning rate times each gradient, then another forward pass measures the result.

| Activation | Initial output | Initial loss | Updated output | Updated loss |
|---|---:|---:|---:|---:|
| ReLU | 0 | 0.64 | 0 | 0.64 |
| Sigmoid | 0.289050 | 0.261069 | 0.299958 | 0.250042 |
| Tanh | −0.716298 | 2.299159 | −0.486026 | 1.653863 |

At `z = -0.9`, ReLU's slope is zero. Multiplying by that slope gives zero parameter gradients, even though the output misses the desired value. JavaScript prints these as `-0` because the upstream gradient is negative. Neither parameter moves, so the next pass sees the same negative preactivation. This illustrates **dying ReLU**. In a larger network, a ReLU neuron can stop learning if its preactivation stays in the zero-slope region for all training examples.

Sigmoid and tanh have nonzero slopes at this starting point. Each update moves its output toward `0.8`. The starting losses differ because the activations produce different outputs from the same `z`. One update on one example does not establish which activation trains better in general.

## Complete example

Source [examples/backprop-activation.js](examples/backprop-activation.js).

```js
import { relu, reluDerivative, sigmoid, sigmoidDerivative, tanh, tanhDerivative } from '../lib/nn.js'

console.log('x, relu, reluDerivative')

for (const x of [-2, -1, 0, 1, 2]) {
    console.log(x, relu(x), reluDerivative(x))
}

console.log('x, sigmoid, sigmoidDerivative')

for (const x of [-2, -1, 0, 1, 2]) {
    console.log(x, sigmoid(x), sigmoidDerivative(x))
}

console.log('x, tanh, tanhDerivative')

for (const x of [-2, -1, 0, 1, 2]) {
    console.log(x, tanh(x), tanhDerivative(x))
}

const input = 2
const weight = -0.5
const bias = 0.1
const desired = 0.8

const activation = tanh
const activationDerivative = tanhDerivative
// Forward pass
const z = input * weight + bias
const output = activation(z)
const loss = (output - desired) ** 2

console.log('activation', activation.name)
console.log('activation derivative', activationDerivative.name)

console.log('input', input)
console.log('weight', weight)
console.log('bias', bias)
console.log('z', z)
console.log('output', output)
console.log('desired', desired)
console.log('loss', loss)

// Backward pass
const lossGradient = 2 * (output - desired)

const activationGradient = activationDerivative(z)

const zGradient = lossGradient * activationGradient

const weightGradient = zGradient * input
const biasGradient = zGradient * 1

console.log('loss gradient', lossGradient)
console.log('activation gradient', activationGradient)
console.log('z gradient', zGradient)
console.log('weight gradient', weightGradient)
console.log('bias gradient', biasGradient)

// Gradient descent
const learningRate = 0.05

const updatedWeight = weight - learningRate * weightGradient
const updatedBias = bias - learningRate * biasGradient

// Another forward pass
const updatedZ = input * updatedWeight + updatedBias
const updatedOutput = activation(updatedZ)
const updatedLoss = (updatedOutput - desired) ** 2

console.log('learning rate', learningRate)
console.log('updated weight', updatedWeight)
console.log('updated bias', updatedBias)
console.log('updated z', updatedZ)
console.log('updated output', updatedOutput)
console.log('updated loss', updatedLoss)
```

Run from the repository root with Deno.

```sh
deno run examples/backprop-activation.js
```

### Tanh (default)

```text
x, relu, reluDerivative
-2 0 0
-1 0 0
0 0 0
1 1 1
2 2 1
x, sigmoid, sigmoidDerivative
-2 0.11920292202211755 0.1049935854035065
-1 0.2689414213699951 0.19661193324148185
0 0.5 0.25
1 0.7310585786300049 0.19661193324148185
2 0.8807970779778823 0.10499358540350662
x, tanh, tanhDerivative
-2 -0.9640275800758169 0.07065082485316443
-1 -0.7615941559557649 0.41997434161402614
0 0 1
1 0.7615941559557649 0.41997434161402614
2 0.9640275800758169 0.07065082485316443
activation tanh
activation derivative tanhDerivative
input 2
weight -0.5
bias 0.1
z -0.9
output -0.7162978701990245
desired 0.8
loss 2.299159231170098
loss gradient -3.0325957403980492
activation gradient 0.4869173611483415
z gradient -1.476623515344319
weight gradient -2.953247030688638
bias gradient -1.476623515344319
learning rate 0.05
updated weight -0.3523376484655681
updated bias 0.17383117576721596
updated z -0.5308441211639202
updated output -0.4860260767926463
updated loss 1.6538630701906856
```

### relu comparison

The activation demonstration lines are identical. The experiment prints:

```text
activation relu
activation derivative reluDerivative
input 2
weight -0.5
bias 0.1
z -0.9
output 0
desired 0.8
loss 0.6400000000000001
loss gradient -1.6
activation gradient 0
z gradient -0
weight gradient -0
bias gradient -0
learning rate 0.05
updated weight -0.5
updated bias 0.1
updated z -0.9
updated output 0
updated loss 0.6400000000000001
```

### sigmoid comparison

The activation demonstration lines are identical. The experiment prints:

```text
activation sigmoid
activation derivative sigmoidDerivative
input 2
weight -0.5
bias 0.1
z -0.9
output 0.289050497374996
desired 0.8
loss 0.261069394232739
loss gradient -1.021899005250008
activation gradient 0.20550030734226343
z gradient -0.21000055965162995
weight gradient -0.4200011193032599
bias gradient -0.21000055965162995
learning rate 0.05
updated weight -0.47899994403483703
updated bias 0.1105000279825815
updated z -0.8474998600870925
updated output 0.2999575817768612
updated loss 0.25004242002244453
```

[Continue to the Chapter 14 preview](backprop.md#next-chapter).

[Learning: Putting It All Together](learning-summary.md) summarizes the training cycle and the experiments so far.

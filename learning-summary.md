# Learning: Putting It All Together

[Back to README](README.md) · [What We've Learned So Far](summary.md)

This reference brings together the training concepts from the [loss](loss.md), [gradient descent](gradient.md), and [backpropagation](backprop.md) examples.

## The training cycle

![Training data feeds a forward pass and loss calculation. Backpropagation computes gradients, gradient descent updates the parameters, and the cycle repeats.](images/summary-training.svg)

**Backpropagation calculates gradients. Gradient descent uses those gradients to update parameters.** For a parameter `p`, the update is `p -= learningRate * gradient`. The next forward pass uses the updated parameters. Our experiments use one example at a time, and the hidden neurons receive their gradients from the final loss without needing desired outputs of their own.

## Glossary

| Term | Meaning |
|---|---|
| **Weights** | Parameters that multiply individual inputs. |
| **Biases** | Parameters added to weighted sums, one per neuron. |
| **Preactivation** | The weighted sum plus bias, usually called `z`. |
| **Activation** | The function that transforms `z` into a neuron's output, or the resulting value in context. |
| **Forward propagation** | Computing the network's output by passing values from one layer to the next. |
| **Loss** | A number measuring how far the output is from the desired result according to the chosen loss function. |
| **Derivative** | The local rate of change of one quantity with respect to another. |
| **Gradient** | The collection of partial derivatives of a scalar such as loss. With one adjustable parameter, it is a single slope. |
| **Chain rule** | The rule for combining derivatives of composed operations, such as multiplying the local slopes along a path. |
| **Backpropagation** | Applying the chain rule backward from the loss to calculate gradients through the network. |
| **Gradient descent** | Updating parameters by subtracting the learning rate times their gradients. |
| **Training** | Repeating the cycle of forward propagation, loss calculation, gradient calculation, and parameter updates on training data. |

## How the experiments build on one another

| Example | What it demonstrates | Chapter |
|---|---|---|
| [loss.js](examples/loss.js) | Measure squared error and MSE, then vary one weight by hand. | [Loss Functions](loss.md) |
| [gradient.js](examples/gradient.js) | Estimate a slope with a small parameter change and train one weight or bias at a time. | [Gradient Descent](gradient.md) |
| [backprop.js](examples/backprop.js) | Calculate derivatives directly and update a weight and bias together. | [Backpropagation](backprop.md) |
| [backprop-network.js](examples/backprop-network.js) | Pass a gradient through two neurons in sequence and update all four parameters from one loss. | [Two Neurons in Sequence](backprop.md#11-two-neurons-in-sequence) |
| [backprop-activation.js](examples/backprop-activation.js) | Include the activation's derivative in the chain rule and compare one update across three activations. | [Backpropagation Through Activation Functions](backprop-activation.md) |

## Activation functions at a glance

The input to each function is the preactivation `z`. The ranges below are mathematical.

| Function | Output | Derivative with respect to `z` | Range | Important property |
|---|---|---|---|---|
| ReLU | `max(0, z)` | 0 for `z < 0`, 1 for `z > 0` | [0, ∞) | At zero the derivative is undefined. Our code uses 0. Negative inputs block the gradient. |
| Sigmoid | `s = 1 / (1 + exp(-z))` | `s * (1 - s)` | (0, 1) | Output is 0.5 at zero. The slope peaks at 0.25 and shrinks toward both ends. |
| Tanh | `t = tanh(z)` | `1 - t * t` | (−1, 1) | Output is zero at zero. The slope peaks at 1 and shrinks toward both ends. |

### One update from the same initial parameters

The [verified Deno runs](backprop-activation.md#comparing-one-gradient-descent-update) all start with input `2`, weight `-0.5`, bias `0.1`, desired output `0.8`, and learning rate `0.05`. The values in the table are rounded.

| Activation | Initial output | Initial loss | Updated output | Updated loss |
|---|---:|---:|---:|---:|
| ReLU | 0 | 0.64 | 0 | 0.64 |
| Sigmoid | 0.289050 | 0.261069 | 0.299958 | 0.250042 |
| Tanh | −0.716298 | 2.299159 | −0.486026 | 1.653863 |

ReLU's slope is zero at the shared starting preactivation of `-0.9`, so neither parameter changes. Sigmoid and tanh each move the output toward `0.8`. The activations start with different losses, and the experiment measures only one update.

## Reusable functions

| Functions in [lib/nn.js](lib/nn.js) | Role |
|---|---|
| `relu`, `sigmoid`, `tanh` | Transform preactivations into neuron outputs. |
| `reluDerivative`, `sigmoidDerivative`, `tanhDerivative` | Evaluate the corresponding local slopes. |
| `neuron`, `layer`, `network` | Run forward propagation at three scales. |
| `randomLayer`, `randomNetwork` | Initialize layers and networks from their dimensions. |
| `squaredError`, `meanSquaredError` | Compare scalar or vector outputs with desired values. |
| `gradient`, `gradientDescent` | Estimate a single parameter's gradient using a forward finite difference and use that estimate in a repeated update loop. |

## Next step

We will extend [backpropagation](backprop.md) from neurons in sequence to layers with multiple neurons and inputs. When one neuron's output feeds several neurons in the next layer, its backward gradient must add the contributions from all those paths.

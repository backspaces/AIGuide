# AI Field Guide — Summary

We've worked through two fundamental ideas on small examples: **how to build a neural network and how to make it learn.**

This is a living summary of our progress through [Chapter 13: Backpropagation](backprop.md).

## 1. Building neural networks

We developed a remarkably simple architecture:

- A [neuron](neuron.md) combines inputs, weights, a bias and an activation function.
- A [layer](layer.md) contains multiple neurons.
- A [network](network.md) connects multiple layers, with the outputs of one layer becoming the inputs of the next.

![A multilayer neural network](images/summary-network.svg)

Our architecture is scalable. We can create networks with arbitrary numbers of layers and neurons.

We can choose initial weights by hand or sample them randomly. Training then adjusts them.

## 2. Making neural networks learn

We've developed a way to make outputs migrate toward desired values.

![The training cycle](images/summary-training.svg)

- **Forward pass:** Calculate the network's output.
- **[Loss function](loss.md):** Measure how far the output is from the desired value.
- **[Backpropagation](backprop.md):** Compute the gradient of the loss with respect to each weight and bias.
- **[Gradient descent](gradient.md):** Adjust the weights and biases to reduce the loss.

Repeat the process until the loss is sufficiently small or another stopping condition is reached.

## 3. Watching the network learn

Our single-neuron experiment demonstrated exactly what we mean by making an output migrate toward a desired value.

![Output approaching the desired value of 2 over ten logged training steps](images/summary-learning.svg)

What's particularly interesting is that we don't tell the network what its weights and biases should be. It discovers suitable values through training.

And we don't even tell the hidden neurons what their outputs should be. Backpropagation calculates how their outputs affect the final loss.

## 4. What remains?

There is an important distinction between what we've accomplished and what we ultimately want.

So far, our backpropagation experiments have trained simplified networks without activation functions to produce a desired output for **one particular input**.

Eventually, we want to train networks with many examples:

| Input | Desired output |
| ---: | ---: |
| 1 | 2 |
| 2 | 4 |
| 3 | 6 |
| 4 | 8 |

Ideally, the network learns the underlying relationship and can correctly respond to an input it has never seen before.

This is called **generalization**. A low loss on one training example tells us how well the network fits that example. To measure generalization, we need to evaluate it on examples it has never seen.

Ultimately, in an LLM, training examples will involve tokens and their relationships to other tokens. Our earlier work on [tokenization](tokens.md), [vocabulary](vocabulary.md), [encoding](encoding.md) and [embeddings](embeddings.md) provides the foundation for representing language numerically.

## The big picture

It is useful to think of our progress in terms of four concepts:

- **Architecture** — how we organize neurons.
- **Inference** — how we use a forward pass to calculate outputs with fixed parameters.
- **Training** — how we improve the network's parameters.
- **Generalization** — how the trained network responds to unfamiliar inputs.

We've established the foundations of the first three, although we still need to incorporate activation functions into backpropagation and generalize our training code.

[Return to the AI Field Guide](README.md)

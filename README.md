# AI Field Guide

Understanding artificial intelligence from the ground up using JavaScript and Deno.

Our goal is to understand how language models work by building small, readable examples from scratch. We favor clarity over efficiency and initially use no external libraries.

**[Summary: What We've Learned So Far](summary.md)** — a living overview of our progress.

**[Learning: Putting It All Together](learning-summary.md)** — a reference for the neural-network training cycle.

## Chapters

1. [Characters and Bytes](bytes.md) — representing text as numbers.
2. [Tokenization](tokens.md) — learning merges with byte pair encoding (BPE).
3. [Vocabulary and Token IDs](vocabulary.md) — assigning integers to tokens.
4. [Encoding and Decoding](encoding.md) — applying BPE merge rules.
5. [Vectors and Matrices](vectors.md) — working with lists and grids of numbers.
6. [Embeddings](embeddings.md) — looking up and comparing token vectors.
7. [A Single Neuron](neuron.md) — combining inputs, weights, bias, and activation.
8. [Neural Layers](layer.md) — combining neurons that share the same inputs.
9. [Neural Networks](network.md) — connecting layers and running a forward pass.
10. [Random Networks](random-networks.md) — initializing networks from their dimensions.
11. [Loss Functions](loss.md) — measuring output error and exploring how one weight affects it.
12. [Gradient Descent](gradient.md) — estimating gradients and training one parameter at a time.
13. [Backpropagation](backprop.md) — working backward from loss to weight gradients (in progress). See also [Backpropagation Through Activation Functions](backprop-activation.md).

## Planned chapters

14. Bigram language models
15. Attention
16. Transformers
17. Training
18. Inference

## Running examples

Install Deno and run examples from the repository root:

```sh
deno run examples/bytes.js
```

## Examples

- [bytes.js](examples/bytes.js) — encode and decode UTF-8 text.
- [layer.js](examples/layer.js) — compare two individual neurons with a dense layer.
- [network.js](examples/network.js) — build and run a network with handwritten weights and biases.
- [random-networks.js](examples/random-networks.js) — initialize a random network and inspect each layer’s output.
- [loss.js](examples/loss.js) — calculate squared error and MSE, then measure how a weight changes network loss.
- [gradient.js](examples/gradient.js) — estimate a gradient and train a single weight or bias.
- [backprop.js](examples/backprop.js) — verify the chain rule for a single neuron.
- [backprop-activation.js](examples/backprop-activation.js) — compare one gradient descent update with ReLU, sigmoid, and tanh.

## Reusable Modules

- [lib/bpe.js](lib/bpe.js) — lists and counts adjacent token pairs, selects the best pair, applies merges, and learns merge rules.
- [lib/math.js](lib/math.js) — adds and scales vectors, computes dot products, transposes and multiplies matrices, creates random vectors and matrices, and computes magnitudes and cosine similarity.
- [lib/nn.js](lib/nn.js) — exports the ReLU, sigmoid, and tanh activation functions and their derivatives, plus functions for a single neuron, dense layers, forward passes, random initialization, squared error, mean squared error, numerical gradients, and gradient descent.

## Directory structure

- [lib/](lib/) — reusable library functions.
- [examples/](examples/) — runnable educational examples.
- [images/](images/) — reusable educational SVG diagrams.
- Root Markdown files — chapters and explanations.

## Development prompts

[Prompt history](prompts.md) records the prompts used to develop this guide.

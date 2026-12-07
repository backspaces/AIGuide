# AI Field Guide

Understanding artificial intelligence from the ground up using JavaScript and Deno.

Our goal is to understand how language models work by building small, readable examples from scratch. We favor clarity over efficiency and initially use no external libraries.

## Chapters

1. [Characters and Bytes](bytes.md) — representing text as numbers.
2. [Tokenization](tokens.md) — learning merges with byte pair encoding (BPE).
3. [Vocabulary and Token IDs](vocabulary.md) — assigning integers to tokens.
4. [Encoding and Decoding](encoding.md) — applying BPE merge rules.
5. [Vectors and Matrices](vectors.md) — working with lists and grids of numbers.
6. [Embeddings](embeddings.md) — looking up and comparing token vectors.
7. [A Single Neuron](neuron.md) — combining inputs, weights, bias, and activation.
8. [Neural Networks](network.md) — connecting neurons into layers and running a forward pass.

## Planned chapters

9. Loss functions
10. Gradient descent
11. Backpropagation
12. Bigram language models
13. Attention
14. Transformers
15. Training
16. Inference

## Running examples

Install Deno and run examples from the repository root:

```sh
deno run examples/bytes.js
```

## Examples

- [bytes.js](examples/bytes.js) — encode and decode UTF-8 text.
- [network.js](examples/network.js) — build and run a network with handwritten weights and biases.
- [network-random.js](examples/network-random.js) — initialize a random network and inspect each layer’s output.

## Reusable Modules

- [lib/bpe.js](lib/bpe.js) — lists and counts adjacent token pairs, selects the best pair, applies merges, and learns merge rules.
- [lib/math.js](lib/math.js) — adds and scales vectors, computes dot products, transposes and multiplies matrices, creates random vectors and matrices, and computes magnitudes and cosine similarity.
- [lib/nn.js](lib/nn.js) — exports the ReLU, sigmoid, and tanh activation functions plus functions for a single neuron, dense layers, forward passes, and random initialization.

## Directory structure

- [lib/](lib/) — reusable library functions.
- [examples/](examples/) — runnable educational examples.
- [images/](images/) — reusable educational SVG diagrams.
- Root Markdown files — chapters and explanations.

## Development prompts

[Prompt history](prompts.md) records the prompts used to develop this guide.

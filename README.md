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

## Planned chapters

7. A single neuron
8. Neural networks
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

## Development prompts

[Prompt history](prompts.md) records the prompts used to develop this guide.

# AIGuide Development Prompts

[Back to README](README.md)

Append future entries in chronological order and keep existing entries intact.

### Chapter navigation

In each chapter’s “Next chapter” section, link the next chapter’s title using a relative Markdown link if the chapter exists. Use plain text for planned chapters. When adding a chapter, update the previous chapter’s reference to link to the new file.

## Chapter 2: Completing the Tokenization Documentation

**Date** December 1, 2026

**Purpose** Bring the tokenization chapter up to date with the finished training example and verify the documented results with Deno.

### Original prompt

```text
We have finished developing `examples/tokens.js` and now need to bring `tokens.md` up to date.



Read `README.md`, `bytes.md`, `tokens.md`, and `examples/tokens.js`.



Update `tokens.md` to reflect our current implementation.

- Retain the original `banana` example as a simple introduction.
- Include our new training text: `walking walked walker talking talked talker`.
- Include the complete current source of all five functions.
- Explain the new `minCount` parameter and stopping condition.
- Introduce the concept of hyperparameters, using `steps` and `minCount` as examples.
- Compare the results of training with 15 steps and `minCount` values of 1, 2, and 3 in a table.
- Explain how spaces naturally become part of tokens.
- Explain why merging pairs that occur only once may be undesirable.
- Explain how `train()` now saves the learned merge rules and returns `{ tokens, rules }`.
- Explain JavaScript's object property shorthand.
- Include the current console output, verified by running `deno run examples/tokens.js`.
- Retain the clickable relative links and existing documentation style.
- End with a brief introduction to our next chapter: Vocabulary and Token IDs.

Keep the explanations simple, educational, and consistent with our goal of understanding every line of code.



Do not modify `examples/tokens.js` or `bytes.md`. Do not implement encoding, decoding, or vocabulary yet.



Report what you changed and whether the documented results match the actual Deno output.
```

### Results

Updated [the tokenization chapter](tokens.md) with all five current functions, the original `banana` walkthrough, and the longer training example. The documented console output matched Deno exactly. With a 15-step limit, thresholds of 1, 2, and 3 left 7, 12, and 24 tokens, respectively.

## Chapter 3: Vocabulary and Token IDs

**Date** December 1, 2026

**Purpose** Document how the vocabulary example assigns stable integer IDs to tokens, restores text, and handles manually supplied merged tokens.

### Original prompt

```text
Read `README.md`, `bytes.md`, `tokens.md`, `prompts.md`, and `examples/vocabulary.js`.



Create `vocabulary.md` as Chapter 3: Vocabulary and Token IDs.



Follow the educational style of our existing chapters and explain each section of the current JavaScript in order.



Include explanations of:

- Creating a vocabulary using `Set`.
- Using array indexes as integer token IDs.
- Looking up IDs using `indexOf()`.
- Creating and using the `tokenToId` Map.
- The difference between `Array.map()` and `Map`.
- Restoring the original text from token IDs.
- The `addToken()` function and how it prevents duplicate entries.
- Why existing token IDs remain unchanged as the vocabulary grows.
- Representing `banana` using six character tokens versus three merged tokens.

Make it particularly clear that `mergedTokens` is currently supplied manually, not derived by an algorithm. Explain that tokenization determines which tokens to use, while the vocabulary assigns their IDs.



Include the complete current code in appropriate sections, a clickable relative link to `examples/vocabulary.js`, and the console output verified by running Deno.



Update `README.md` to link to the new chapter.



Append this complete prompt and a summary of its results to `prompts.md`, following our established format.



Do not modify the JavaScript or previous chapters.



End with a brief introduction to Chapter 4: Encoding and Decoding, where we will connect our BPE training rules to our vocabulary.
```

### Results

Created and linked [Chapter 3](vocabulary.md). It explains all sections of the example and compares the six character IDs with the three IDs for manually supplied merged tokens. Deno confirmed that both sequences restore `banana` and that adding `an` twice returns the same ID. The chapter ends with a preview of encoding and decoding with BPE rules.

## Chapter 4: Learning BPE Rules for Encoding and Decoding

**Date** December 2, 2026

**Purpose** Share the existing BPE functions and use them to learn the rules in the encoding example.

### Original prompt

````text
We are continuing Chapter 4 of AIGuide: Encoding and Decoding.



Read `README.md`, `tokens.md`, `vocabulary.md`, `prompts.md`, and the current JavaScript examples.

### 1. Create examples/bpe.js

Extract the five existing functions from `examples/tokens.js`:

- pairs()
- countPairs()
- bestPair()
- merge()
- train()

Preserve their existing algorithms and parameter names. Remove console logging from the reusable functions.



Export all five functions using standard JavaScript ES modules.



Do not include demonstration code in bpe.js.

### 2. Update examples/encoding.js

Import the necessary functions:
```javascript
import { train, merge } from './bpe.js'
```

Remove the local merge() function and replace the manually supplied rules with:
```javascript
const text = 'banana'
const { rules } = train([...text], 2, 1)
```

Add a console.log showing the learned rules.



Preserve the existing vocabulary, encode(), decode(), and demonstration code.

### 3. Verify

Run the example using Deno and verify that:

- The learned rules are ["a,n", "b,an"].
- The vocabulary is ["b", "a", "n", "an", "ban"].
- Encoding banana produces [4, 3, 1].
- Decoding those IDs produces banana.

### 4. Preserve our earlier chapters

Leave tokens.js and vocabulary.js unchanged so that the earlier chapters remain self-contained.



Preserve my recent changes to bytes.js.



Do not create encoding.md yet. We will review the implementation together first.

### 5. Record and publish

Append this complete prompt and a summary of its results to prompts.md.



Commit and push the changes to GitHub.



Report the changed files and Deno console output.



As always, use plain JavaScript, no external dependencies, and favor simplicity and readability.
````

### Results

Extracted the five BPE functions into [examples/bpe.js](lib/bpe.js) and used them in [examples/encoding.js](examples/encoding.js). Deno confirmed the learned rules `["a,n", "b,an"]`, the vocabulary `["b", "a", "n", "an", "ban"]`, and the round trip from `banana` to `[4, 3, 1]` and back.

## Chapter 4: Completing the Encoding and Decoding Documentation

**Date** December 2, 2026

**Purpose** Document the completed tokenizer example, bring Chapter 1 in sync with the bytes example, and publish the updated chapters and local JavaScript changes.

### Original prompt

```text
We have completed Chapter 4 of AIGuide: Encoding and Decoding.



Read the existing Markdown chapters and the current JavaScript examples, including my recent local changes.

### Create encoding.md

Follow the educational style of our previous chapters.



Explain:

- The distinction between training text and input text.
- How train() discovers merge rules.
- Our new reusable bpe.js module and its five exported functions.
- How we derive the vocabulary from the training text and learned rules.
- How we create the tokenToId Map.
- How encode() applies the learned rules and returns integer IDs.
- How decode() restores the original text.
- The principle of training once and encoding many times.

Include the complete current encoding.js source, clickable links to encoding.js and bpe.js, and verified Deno console output.



Explain our current simplifications and limitations, including unknown characters, comma-separated pair keys, and the distinction between our character-based implementation and byte-level BPE.

### Update bytes.md

Incorporate my recent changes to bytes.js, which now displays characters as well as bytes.



Explain why "Ciao, perché?" contains 13 characters but requires 14 UTF-8 bytes.



Verify the console output using Deno.

### Update navigation

- Add Chapter 4 to README.md.
- Make the Next Chapter link in vocabulary.md point to encoding.md.
- Introduce Chapter 5: Vectors and Matrices at the end of encoding.md.
- Preserve our existing chapter content.

### Record and publish

Append this complete prompt and a results summary to prompts.md.



Include my recent local JavaScript changes in the commit.



Commit and push everything to GitHub.



Do not change the JavaScript algorithms or begin implementing Chapter 5.
```

### Results

Added [Chapter 4](encoding.md) with the complete encoding example, its limitations, and a preview of Vectors and Matrices. Updated [Chapter 1](bytes.md) to explain the 13 code points and 14 UTF-8 bytes in `Ciao, perché?` and linked Chapter 4 from the README and Chapter 3. Both source listings and console output blocks match the Deno examples, including the existing local JavaScript changes.

## Chapter 1: Recognizing Multibyte UTF-8 Characters

**Date** December 2, 2026

**Purpose** Explain how UTF-8 marks the start and continuation of a code point and demonstrate all four byte lengths.

### Original prompt

`````text
Update Chapter 1 of AIGuide to explain how UTF-8 handles characters requiring multiple bytes.



Read the current bytes.md and examples/bytes.js.

### Update bytes.md

Add a section titled "How UTF-8 Recognizes Multibyte Characters."



Explain:

- UTF-8 uses fixed encoding rules rather than learned rules.
- How TextEncoder and TextDecoder implement these rules.
- How the leading bits identify the number of bytes in a Unicode code point.
- The meaning of continuation bytes.

Include this table:

| Binary pattern | Meaning                         |
| -------------- | ------------------------------- |
| 0xxxxxxx       | One-byte character              |
| 110xxxxx       | Start of a two-byte character   |
| 1110xxxx       | Start of a three-byte character |
| 11110xxx       | Start of a four-byte character  |
| 10xxxxxx       | Continuation byte               |

Use our existing example of é, represented by decimal bytes 195 and 169, or binary 11000011 and 10101001.



Explain how the decoder recognizes that these two bytes belong together.

### Update examples/bytes.js

Append this simple demonstration:
```javascript
for (const char of ['a', 'é', '€', '😀']) {
    console.log(char, encode(char))
}
```

Run it with Deno and include the verified output in bytes.md.

### Compare UTF-8 and BPE

Briefly explain the distinction between:

- UTF-8: fixed encoding rules.
- BPE: merge rules learned from training text.

Both represent text using integers, but for different purposes.

### Finish

- Preserve all existing educational content.
- Update the source listing in bytes.md to match bytes.js.
- Preserve clickable chapter navigation.
- Append this complete prompt and a results summary to prompts.md.
- Commit and push the changes to GitHub.

Keep the explanation simple and consistent with our existing educational style.
````

### Results

Updated [Chapter 1](bytes.md) with the leading-byte and continuation-byte patterns, a walkthrough of decoding `é`, and a comparison of UTF-8 and BPE. The example now prints UTF-8 sequences of one through four bytes. The chapter's full source listing and output match the script and its Deno output.

## Chapter 1: Displaying UTF-8 Bytes in Binary

**Date** December 2, 2026

**Purpose** Show the decimal and binary forms of the same UTF-8 bytes and connect the examples to the byte-pattern table.

### Original prompt

````text
Update the multibyte character demonstration in examples/bytes.js to display both decimal and binary representations:
```javascript
for (const char of ['a', 'é', '€', '😀']) {
    const bytes = encode(char)
    const bits = bytes.map(byte => byte.toString(2).padStart(8, '0'))
    console.log(char, bytes, bits)
}
```

Update bytes.md with the new code and verified Deno output near the end of the chapter, before the Next Chapter link.



Explain toString(2) and padStart(8, '0') briefly.



Point out how the leading bits in each example correspond to our UTF-8 binary pattern table.



Preserve existing content and navigation.



Append this prompt and its results to prompts.md, then commit and push to GitHub.
````

### Results

Updated [the bytes example](examples/bytes.js) to print decimal bytes alongside eight-digit binary strings. [Chapter 1](bytes.md) shows the verified output, explains both JavaScript methods, and connects each leading byte and its continuation bytes to the UTF-8 pattern table.

## Chapter 1: Displaying Binary Bytes Without Quotation Marks

**Date** December 2, 2026

**Purpose** Review and publish the manual updates to the binary byte display and its documentation.

### Original prompt

```text
I have manually updated examples/bytes.js and bytes.md to display binary byte values without quotation marks.



I have successfully tested bytes.js with Deno.

- Review the changes and confirm that the Markdown code listings and output match bytes.js.
- Append this prompt and a summary of the changes to prompts.md.
- Commit and push to GitHub.

Do not change the implementation or educational content unless you find an inconsistency.
```

### Results

The [bytes example](examples/bytes.js) joins the eight-digit binary strings for display without quotation marks and preserves their leading zeros. Both updated code listings in [Chapter 1](bytes.md) match the script, and both output blocks match a fresh Deno run. The manual edits needed no corrections.

## Chapter 5: Vectors and Matrices

**Date** December 3, 2026

**Purpose** Document the vector and matrix operations and make the nested loops in transposition and multiplication easy to follow.

### Original prompt

````text
Complete Chapter 5: Vectors and Matrices in AIGuide.

### 1. Update examples/vectors.js

Replace transpose() with our more readable implementation:
```javascript
function transpose(m) {
    const firstRow = m[0]

    return firstRow.map((_, i) => {
        const column = m.map(row => row[i])
        return column
    })
}
```

Use this implementation of matMul():
```javascript
function matMul(m, n) {
    const columns = transpose(n)

    return m.map(row => {
        return columns.map(col => dot(row, col))
    })
}
```

Preserve the existing functions and demonstrations.



Run the complete example with Deno and verify the results.

### 2. Create vectors.md

Follow the educational style of our first four chapters.



Cover:

- Scalars, vectors and matrices
- Vector addition: add()
- Scalar multiplication: scale()
- Dot product: dot()
- Matrix dimensions and indexing
- Matrix-vector multiplication: matVec()
- Matrix transposition: transpose()
- Matrix-matrix multiplication: matMul()

For each function, explain the mathematics, JavaScript implementation, and example output.



Give particular attention to transpose():

- Explain how m[0] determines the number of columns.
- Explain the unused callback parameter \_.
- Explain the outer and inner map() calls separately.
- Demonstrate extracting individual columns.
- Explain how map() can return an array for each element.

Also include the equivalent compact implementation:
```javascript
function transpose(m) {
    return m[0].map((_, i) => m.map(row => row[i]))
}
```

Explain the nested map() calls in matMul() similarly.



Explain why dot products and matrix multiplication are fundamental to neural networks.



Include the complete source listing and verified Deno output.



Document our assumption that matrices are nonempty, rectangular, and have compatible dimensions. Do not add error checking.

### 3. Update navigation

- Add the clickable vectors.md link to README.md.
- Update encoding.md with a clickable Next Chapter link to vectors.md.
- Include a Back to README link in vectors.md.
- Preview Chapter 6: Embeddings, without creating it yet.

### 4. Finish

- Append this complete prompt and a results summary to prompts.md.
- Preserve all previous educational content.
- Commit and push to GitHub.

Our guiding principle is readability rather than minimum line count. We want to understand every line of JavaScript and the mathematics it implements.



Use plain JavaScript, Deno, and no dependencies.
````

### Results

Created and linked [Chapter 5](vectors.md). It explains all six functions, traces the nested calls to `map()`, and documents the dimension assumptions. The [example](examples/vectors.js) uses the expanded implementations and preserves the existing demonstrations. Deno verified the full output, including the matrix-vector result `[14, 32]` and the matrix product `[[22, 28], [49, 64]]`.

## Chapter 6: Embeddings

**Date** December 3, 2026

**Purpose** Explain how token IDs retrieve vectors and how dot products and cosine similarity compare those vectors.

### Original prompt

```text
Complete Chapter 6: Embeddings in AIGuide.

### 1. Review examples/embeddings.js

We have developed and successfully tested six functions:

- embed(ids, matrix)
- randomVector(dimensions)
- randomMatrix(rows, columns)
- dot(a, b)
- magnitude(v)
- cosineSimilarity(a, b)

Preserve our existing implementations and demonstrations. Do not refactor them.



Run the complete example with Deno and verify the results.

### 2. Create embeddings.md

Follow the educational style of our previous chapters.



Explain:

- Why token IDs alone are insufficient for neural networks.
- How an embedding matrix associates each token ID with a vector.
- Vocabulary size versus embedding dimensions.
- How embed() uses map() to retrieve matrix rows.
- How banana becomes [4, 3, 1] and then a matrix of embedding vectors.
- How Array.from() works, including its length property and callback.
- How Math.random() \* 2 - 1 generates values in the range [-1, 1).
- How randomMatrix() reuses randomVector().
- Why repeated tokens retrieve identical vectors from the same embedding matrix, using anan as our example.
- How dot products compare vectors.
- How magnitude() reuses dot() and relates to the Pythagorean theorem.
- How cosineSimilarity() reuses dot() and magnitude().
- Why cosine similarity is independent of vector length.

Explain our final experiment with x = [3, 4], y = [6, 8], and z = [-4, 3].



Include the complete source listing and actual Deno output. Explain that the randomly generated numbers will differ between runs and that floating-point arithmetic can introduce small rounding differences.



Explain that our fixed embeddings are invented for demonstration, and our random embeddings have not been trained. Real language models learn embedding values during training.



Document our simplifications, including valid token IDs, compatible vector dimensions, nonzero magnitudes for cosine similarity, and simple random initialization.

### 3. Update Chapter 5

I have manually removed the commented-out matrix experiment from both examples/vectors.js and vectors.md.



Preserve these changes and verify that the source listing still matches the script.

### 4. Update navigation

- Add Chapter 6: Embeddings to README.md with a clickable link.
- Update vectors.md with a clickable Next Chapter link to embeddings.md.
- Include a Back to README link in embeddings.md.
- Preview Chapter 7: A Single Neuron, without creating it yet.

### 5. Finish

- Append this complete prompt and a results summary to prompts.md.
- Preserve all previous educational content.
- Commit and push to GitHub.

Continue using plain JavaScript, Deno, and no dependencies. Favor readability over minimum line count.
```

### Results

Added [Chapter 6](embeddings.md) with the unchanged example source and actual Deno output. The chapter explains embedding lookups, random initialization, and vector comparisons. Deno confirmed that both instances of `an` retrieve the same row and that the final cosine similarities are 1 and 0. Updated navigation and verified that the Chapter 5 listing and output still match the vectors example after the manual cleanup.

## Reusable Vector and Matrix Mathematics

**Date** December 4, 2026

**Purpose** Share the existing mathematics functions while keeping the teaching examples self-contained.

### Original prompt

`````text
Create a reusable mathematical module, examples/math.js, for AIGuide.

### 1. Create examples/math.js

Copy the following functions from examples/vectors.js:

- add()
- scale()
- dot()
- matVec()
- transpose()
- matMul()

Copy the following functions from examples/embeddings.js:

- randomVector()
- randomMatrix()
- magnitude()
- cosineSimilarity()

Export all ten functions.



Preserve our existing implementations exactly, including the expanded, readable versions of transpose() and matMul().



Include only functions in math.js. Do not include demonstrations, console.log statements, or global example data.



Do not include embed(), since it is specific to embeddings rather than general mathematics.

### 2. Preserve earlier chapters

Keep vectors.js and embeddings.js self-contained and unchanged. Their duplication of these functions is intentional for educational purposes.



Keep bpe.js unchanged.

### 3. Update examples/neuron.js

If neuron.js already exists, replace its local dot() function with:
```javascript
import { dot } from './math.js'
```

Preserve everything else. If neuron.js does not yet exist, do not create it.

### 4. Verify

Run vectors.js, embeddings.js, and neuron.js (if present) with Deno.



Verify that all ten exported functions work correctly.

### 5. Update documentation

Add a Reusable Modules section to README.md with clickable links to:

- examples/bpe.js — tokenization functions.
- examples/math.js — vector and matrix mathematics.

Include a brief description of each module's exported functions.



Do not create Chapter 7 documentation yet.

### 6. Finish

Append this complete prompt and a results summary to prompts.md.



Commit and push to GitHub.



Continue using plain JavaScript, Deno, and no dependencies. Favor readability over minimum line count.
````

### Results

Added [examples/math.js](lib/math.js) with ten exports copied from the two teaching examples and linked both reusable modules from the README. All ten exports passed direct checks in Deno, and the vectors, embeddings, and neuron scripts ran successfully. The local neuron draft only defines and prints inputs, weights, and bias, so it had no dot product to replace and stayed outside the commit.

## Chapter 7: A Single Neuron

**Date** December 4, 2026

**Purpose** Explain the calculations and design choices in the neuron example, from the weighted sum through interchangeable activation functions.

### Original prompt

````text
Complete Chapter 7 of AIGuide: A Single Neuron.

## 1. Create neuron.md

Use the current examples/neuron.js as the authoritative source for the code. Follow the style and organization of our previous chapters.



Include the following topics in the order we developed them:

### The artificial neuron

- Inputs, weights, and bias.
- The loose analogy with biological neurons.
- A simple diagram showing inputs, weighted sum, bias, activation, and output.

### Weighted sum

- Importing dot() from our reusable math.js module.
- Explain the calculation using our actual inputs and weights.
- Explain positive and negative weights.

### Bias

- Explain how bias shifts the neuron's response.
- Introduce z as the value before activation.

### Activation functions

- Explain what activation means.
- Explain why nonlinear activation functions are necessary.
- Explain why multiple layers without nonlinear activation are equivalent to a single affine transformation.

### ReLU

- Explain Math.max(0, x).
- Include examples with negative, zero, and positive inputs.

### Our first neuron() function

- Combine the weighted sum, bias, and activation.
- Explain our three tests with different inputs but identical weights and bias.
- Include a table showing inputs, weighted sum, z, and output.

### Sigmoid and Tanh

- Explain both functions and their output ranges.
- Explain Math.exp() and Math.tanh().
- Include a comparison table for ReLU, Sigmoid, and Tanh using inputs -2, -1, 0, 1, and 2.

### Passing functions as arguments

Explain our final neuron implementation:
```javascript
function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}
```

Explain:

- JavaScript functions as arguments.
- Default parameter values.
- Passing sigmoid rather than sigmoid().
- How this makes neuron() independent of the particular activation function.

### Learning

Explain that our weights and bias are currently manually chosen. In a trained neural network, these parameters are adjusted during training. The activation function is generally chosen when designing the network.

### Complete example

Include the complete current source of examples/neuron.js and its actual Deno output.



Explain any minor floating-point differences.



Include a clickable link to examples/neuron.js and examples/math.js.

## 2. Update navigation

- Add Chapter 7 to README.md.
- Add a Next Chapter link to neuron.md in embeddings.md.
- Include a Previous Chapter link in neuron.md.
- Preview Chapter 8: Neural Networks, but do not create or link to a nonexistent file.

## 3. Verify

Run:
```
deno run examples/neuron.js
```

Verify that the documentation agrees with the actual source and output.



Do not modify neuron.js or math.js unnecessarily. Report any discrepancies.

## 4. Finish

Append this complete prompt and a results summary to prompts.md.



Commit and push to GitHub.



Maintain our established principles:

- Plain JavaScript.
- Deno.
- No dependencies.
- Readability over brevity.
- Understand every line.
- Preserve existing educational content.
````

### Results

Added and linked [Chapter 7](neuron.md), including a neuron diagram, the worked examples, and a comparison of ReLU, sigmoid, and tanh. The full source and output match the existing example and a fresh Deno run. The chapter explains the rounding visible in the output and previews Neural Networks.

## Chapter 7: Defining Activation

**Date** December 4, 2026

**Purpose** Open the activation functions section with a short definition of activation.

### Original prompt

```text
In neuron.md, add the following bold sentence at the beginning of the "Activation functions" section:

**Activation is the process of deciding how a neuron responds to its combined inputs.**

Retain the existing explanation and all subsequent content.

Append this prompt and results summary to prompts.md, then commit and push to GitHub.
```

### Results

Added the requested bold sentence at the start of the activation functions section in [Chapter 7](neuron.md) and preserved the rest of the chapter.

## Preparing Chapter 8: Reusable Neuron and Activations

**Date** December 4, 2026

**Purpose** Make the neuron and activation functions reusable for later examples.

### Original prompt

````text
Prepare for Chapter 8 of AIGuide by creating a reusable neural network module.



Create examples/nn.js containing:
```javascript
import { dot } from './math.js'

export function relu(x) {
    return Math.max(0, x)
}

export function sigmoid(x) {
    return 1 / (1 + Math.exp(-x))
}

export function tanh(x) {
    return Math.tanh(x)
}

export function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}
```

Verify that these implementations match our existing examples/neuron.js.



Keep neuron.js unchanged for educational purposes.



Do not add demonstration code or console.log statements to nn.js.



Update the Reusable Modules section in README.md with a clickable link to examples/nn.js and a brief description of its four exported functions.



Verify all four exports with Deno.



Do not create Chapter 8 documentation or additional neural network functions yet. We will develop those incrementally.



Append this complete prompt and a results summary to prompts.md.



Commit and push to GitHub.
````

### Results

Added [examples/nn.js](lib/nn.js) and linked it from the README. Its four implementations match the original neuron example. Deno verified all four exports, including default ReLU and explicit sigmoid and tanh activations for the neuron. The module runs silently, and the teaching example is unchanged.

## Chapter 7: Integrating Educational SVG Diagrams

**Date** December 5, 2026

**Purpose** Add the supplied diagrams to Chapter 7 and keep the Chapter 8 diagrams available for its future chapter.

### Original prompt

```text
I've added an images/ folder to AIGuide containing five SVG diagrams.



Please integrate these into our documentation.



In neuron.md (Chapter 7):

- Insert images/neuron.svg near the explanation of a single neuron.
- Insert images/activation-functions.svg near the discussion of ReLU, sigmoid and tanh.
- Insert images/linear-nonlinear.svg near the explanation of why nonlinear activation functions are important.

Use standard relative Markdown image syntax, with descriptive alt text.



The remaining two images are for Chapter 8:

- images/dense-layer.svg
- images/neural-network.svg

If network.md does not yet exist, leave these two images for when we complete Chapter 8.



Update README.md to explain that images/ contains reusable educational SVG diagrams.



Preserve all existing educational content, code examples and navigation links. Do not modify the JavaScript files.



Verify that all new image references point to existing files.



As usual, record this complete prompt and a summary of the results in prompts.md, then commit and push to GitHub.
```

### Follow-up prompt

```text
The images/ folder is now installed in AIGuide. Please verify that all five SVG files exist and proceed with my previous prompt.

Leave the Chapter 8 images unreferenced until we create network.md.

Record the results in prompts.md, commit and push.
```

### Results

Verified all five SVG files and added three relative image references with descriptive alt text to [Chapter 7](neuron.md). Documented the purpose of the image folder in the README. The two Chapter 8 assets are included for future use. Existing educational content, examples, and navigation were preserved.

## Separating Reusable Libraries from Runnable Examples

**Date** December 7, 2026

**Purpose** Give reusable functions and runnable teaching examples separate directories and update their references.

### Original prompt

```text
Let's reorganize AIGuide to separate reusable library functions from runnable examples.

1. Fix examples/nn.js by removing the duplicate import and duplicate function definitions. It should contain exactly six exported functions: relu, sigmoid, tanh, neuron, layer and network.
2. Create a lib/ directory at the repository root.
3. Move these three files from examples/ to lib/:
   - bpe.js
   - math.js
   - nn.js
4. Update all JavaScript imports to reflect the new locations.
5. Update all affected Markdown links, code snippets and descriptions, including README.md.
6. Explain the directory structure in README.md:
   - lib/ — reusable library functions
   - examples/ — runnable educational examples
   - images/ — educational SVG diagrams
   - Root Markdown files — chapters and explanations
7. Run all JavaScript examples using Deno to verify that nothing has broken.

Preserve our existing educational content, images and chapter navigation. Do not introduce new functionality or dependencies.



Record this complete prompt and a summary of the results in prompts.md.



Commit and push to GitHub.
```

### Results

Moved the three reusable modules into [lib/](lib/) and updated example imports, chapter listings, and documentation links. The saved neural network module already contained one import and the six requested exports, which were verified after the move. All eight runnable examples passed with Deno, including the existing network example.

## Chapter 8: Neural Networks

**Date** December 7, 2026

**Purpose** Create a study guide for the network example, from the first two neurons through random initialization and a forward pass.

### Original prompt

```text
Let's complete Chapter 8 of AIGuide: Neural Networks.



Create network.md as a detailed educational companion to the current examples/network.js.



The purpose of this chapter is to help me study and understand every line of network.js, not merely summarize what it does.



Read the current versions of:

- examples/network.js
- examples/neuron.js
- lib/nn.js
- lib/math.js
- neuron.md
- embeddings.md
- README.md
- The existing SVG files in images/

Organize the chapter in the same order as the experiments in network.js:

1. Multiple neurons receiving the same inputs.
2. Organizing weights and biases into a layer.
3. Understanding the layer() implementation, including its map callback.
4. Connecting two layers.
5. Representing a network as an array of layer objects.
6. Understanding network() and the forward pass.
7. Creating random layers with randomLayer().
8. Creating complete networks with randomNetwork().
9. Examining the intermediate outputs of each layer.
10. The architecture of our reusable library functions.

Include code snippets, explanations, numerical examples, console output and the complete network.js listing.



Explain the dimensions of every weight matrix and bias vector. For the network dimensions [3, 4, 2, 1], explain why there are seven neurons, 22 weights, seven biases and 29 parameters.



Explain why random networks can produce zero outputs with ReLU and zero biases. Make clear that random weights are not learned weights.



**Illustrations**



Inspect and reuse our existing SVG illustrations where appropriate. Create additional SVGs in images/ as needed:

- dense-layer.svg — three inputs and two neurons.
- neural-network.svg — our handwritten numerical network, with actual weights, biases and outputs.
- neural-network-symbolic.svg — the same network using symbolic variable names.
- random-network.svg — the [3, 4, 2, 1] architecture.
- network-forward-pass.svg — intermediate neuron outputs during a forward pass.
- network-creation-hierarchy.svg — randomNetwork → randomLayer → randomMatrix → randomVector.
- network-execution-hierarchy.svg — network → layer → neuron → dot and activation.

Embed these illustrations in the appropriate sections of network.md using relative Markdown image links.



Make the SVGs readable in GitHub, GitHub Pages, VS Code and Typora. Preserve existing illustrations unless they need correction.



**Additional updates**

- Synchronize neuron.md with my recent console.log heading added to examples/neuron.js, including its sample output.
- Update README.md to include Chapter 8.
- Add a clickable Next Chapter link in neuron.md.
- Include a preview of Chapter 9 — Loss Functions — in network.md.
- Use clickable relative links to our JavaScript source files.
- Preserve all existing educational content.
- Do not introduce new JavaScript functionality or dependencies.

Run all JavaScript examples using Deno and verify the documentation against the actual results. Note that random output varies between runs.



Record this complete prompt and a summary of the results in prompts.md.



Commit and push to GitHub.
```

### Results

Added [Chapter 8](network.md) with a worked walkthrough, seven illustrations, the complete example, and output from a Deno run. Verified the network's 29 parameters and the agreement between the final forward-pass output and the last layer output. Synchronized Chapter 7 with the new activation-table heading, updated navigation, and ran all eight examples with Deno. The commit includes the existing JavaScript edits as written.

## Chapter 8: Separating the Handwritten and Random Examples

**Date** December 7, 2026

**Purpose** Give the two Chapter 8 experiments independent scripts while keeping their explanations together.

### Original prompt

````text
Refactor Chapter 8 of AIGuide to separate the handwritten and randomly generated network experiments.



The current examples/network.js contains both. Split it into:



**1. examples/network.js**



Keep the handwritten example, from the imports and inputs through:
```javascript
console.log('network', network(inputs, layers))
```

Import only neuron, layer, and network from lib/nn.js.



**2. examples/network-random.js**



Move the remaining experiments into this new file:

- randomLayer(3, 2)
- randomNetwork([3, 4, 2, 1])
- Running the generated network
- Logging intermediate layer outputs

Give this file its own inputs and import only the functions it needs from lib/nn.js.



**3. network.md**



Keep this as one Chapter 8 document with two clearly marked parts:

- Part 1: Building a Network
- Part 2: Generating a Random Network

Update code links, code listings, commands, and sample console output to match the new files. Preserve all existing explanations, numerical examples, seven SVG illustrations, and chapter navigation.



**4. README.md**



Add clickable links to both examples.



Do not change lib/nn.js or lib/math.js. Do not add dependencies or new functionality.



Run both examples with Deno and verify the results.



Record this complete prompt and a results summary in prompts.md.



Commit and push to GitHub.
````

### Results

Separated the handwritten and random experiments into two runnable files and linked both in the README. [Chapter 8](network.md) now has two parts with separate listings, commands, and output blocks. The random sample remains the run used by the forward-pass illustration. Both scripts ran in Deno, and the reusable library files and all seven illustrations were preserved.

## Chapters 8–10: Neural Layers, Neural Networks, and Random Networks

**Date** December 7, 2026

**Purpose** Give each experiment its own runnable example and chapter so readers can study one concept at a time.

### Original prompt

```text
Let's reorganize the Neural Networks material in AIGuide into three smaller, independent chapters.



Our goal is to maintain our original educational philosophy: small, readable JavaScript examples, one concept at a time, with accompanying Markdown explanations and illustrations.

## 1. Chapter 8 — Neural Layers

Create:

- examples/layer.js
- layer.md

Move the appropriate material from the existing network.js and network.md into these files.



Cover:

- Multiple neurons receiving the same inputs.
- Organizing weights into a matrix.
- Organizing biases into a vector.
- Understanding the layer() function and its map callback.
- Comparing individual neuron calls with a layer call.
- Understanding a fully connected (dense) layer.

Include the existing dense-layer.svg illustration.

## 2. Chapter 9 — Neural Networks

Retain:

- examples/network.js
- network.md

Simplify these files to focus on:

- Connecting multiple layers.
- Using one layer's outputs as the next layer's inputs.
- Representing a network as an array of layer objects.
- Understanding the network() function.
- Understanding the forward pass.
- Our handwritten network that produces [1.5].

Include:

- neural-network.svg
- neural-network-symbolic.svg
- network-execution-hierarchy.svg

## 3. Chapter 10 — Random Networks

Create:

- examples/random-networks.js
- random-networks.md

Move the remaining random network experiments and explanations into these files.



Cover:

- randomLayer()
- randomNetwork()
- Creating networks from an array of dimensions.
- Our [3, 4, 2, 1] example.
- Counting neurons, weights, biases and parameters.
- Running randomly initialized networks.
- Examining intermediate layer outputs.
- Understanding zero outputs with ReLU.
- The distinction between random and learned weights.

Include:

- random-network.svg
- network-forward-pass.svg
- network-creation-hierarchy.svg

The plural filename random-networks allows us to add further experiments with random initialization and different architectures later. Do not implement those additional experiments now.

## 4. Reusable library functions

Keep lib/nn.js, lib/math.js and lib/bpe.js unchanged.



All eight neural network functions should remain together in lib/nn.js.



Each runnable example should import only the functions it needs and contain its own input data. Do not introduce dependencies between example files.

## 5. Documentation

Each chapter should include:

- Step-by-step explanations.
- Relevant code snippets.
- Complete JavaScript source listing.
- Clickable relative links to source files.
- Appropriate SVG illustrations.
- Deno run command.
- Actual sample console output.
- Previous and Next Chapter navigation.

Preserve all existing educational content and illustrations, distributing them among the appropriate chapters.



Update README.md and all affected chapter navigation.



The revised chapter sequence is:

1. Characters and Bytes
2. Tokenization
3. Vocabulary and Token IDs
4. Encoding and Decoding
5. Vectors and Matrices
6. Embeddings
7. A Single Neuron
8. Neural Layers
9. Neural Networks
10. Random Networks
11. Loss Functions
12. Gradient Descent
13. Backpropagation
14. Bigram Language Models
15. Attention
16. Transformers
17. Training
18. Inference

Chapters 11–18 remain planned chapters. Do not create them yet.

## 6. Verification

Run all JavaScript examples using Deno.



Verify that:

- All examples run independently.
- The handwritten network still returns [1.5].
- The random network's final output matches its last intermediate layer output.
- Markdown code listings match the actual source files.
- All relative links and SVG references resolve.
- All existing educational content is preserved.

Record this complete prompt and a summary of the results in prompts.md.



Commit and push to GitHub.
```

### Results

Divided the material among [Neural Layers](layer.md), [Neural Networks](network.md), and [Random Networks](random-networks.md), with an independent script for each. The explanations, numerical examples, and all seven SVGs were redistributed. Updated the README and chapter navigation. All ten examples ran in Deno. The handwritten network returned `[1.5]`, and the random network's final output matched its last logged layer. The library modules stayed unchanged.

## Chapter 8: Labeling Dense Layer Weights and Biases

**Date** December 7, 2026

**Purpose** Show the exact parameters from the dense-layer example on the diagram.

### Original prompt

```text
Update images/dense-layer.svg to include the actual weights and biases from examples/layer.js.



Label each connecting line with its weight:

- Input 1 → upper neuron: 0.2
- Input 2 → upper neuron: 0.5
- Input 3 → upper neuron: -0.3
- Input 1 → lower neuron: 0.4
- Input 2 → lower neuron: -0.2
- Input 3 → lower neuron: 0.6

Label the upper neuron's bias as 0.1 and the lower neuron's bias as -0.2.



Preserve the input values [1, 2, 3] and output values [0.4, 1.6].



Make sure the weight labels are clearly associated with their respective lines and do not overlap.



Preserve the existing SVG style and filename so that layer.md automatically displays the updated illustration.



Verify the numerical labels against layer.js.



Record this prompt and results in prompts.md, then commit and push to GitHub.
```

### Results

Updated [the dense-layer diagram](images/dense-layer.svg) in place. Its six weight labels and two bias labels match the example, and the input and rounded output labels are preserved. The weight labels sit on separated portions of the lines with white backgrounds. The existing reference in [Chapter 8](layer.md) resolves to the updated diagram.

## Chapter 8: Showing the Dense Layer Parameters

**Date** December 7, 2026

**Purpose** Connect the diagram's neuron labels to the weight matrix and bias vector in the JavaScript example.

### Original prompt

```text
Immediately below the dense-layer.svg illustration in layer.md, show the actual weight matrix and bias vector from layer.js.

Include a small table identifying each neuron's weight vector, bias and output.

Explain that each row of the weight matrix is the weight vector of one neuron.

Preserve the existing illustration, which is nicely done. No JavaScript changes are needed.

Record the prompt and results in prompts.md, then commit and push to GitHub.
```

### Results

Added the exact weight matrix and bias vector below the illustration in [Chapter 8](layer.md), followed by a table pairing each neuron with its weights, bias, and rounded output. Verified the values against the script and a Deno run. The illustration and JavaScript were preserved.

## Chapter 8: Explaining Dense Layer Shapes

**Date** December 7, 2026

**Purpose** Connect the inputs, weights, biases, and outputs in the diagram to their shapes and roles in the layer.

### Original prompt

```text
Immediately below the dense-layer.svg illustration in layer.md, show the inputs, weight matrix and bias vector together, using the actual values from layer.js.

Include a table explaining the shape and purpose of inputs, weights, biases and outputs.

Also show each neuron's weight vector, bias and output. Explain that each row of the weight matrix is the weight vector of one neuron.

Preserve the existing illustration. No JavaScript changes are needed.

Record the prompt and results in prompts.md, then commit and push to GitHub.
```

### Results

Added the input vector to the parameter listing immediately below the illustration in [Chapter 8](layer.md) and added a shape-and-purpose table. Retained the per-neuron values and the explanation that each weight row belongs to one neuron. The listing matches the JavaScript, and the rounded outputs agree with Deno. The illustration and JavaScript were preserved.

## Chapter 8: Logging the Layer Weights and Biases

**Date** December 7, 2026

**Purpose** Show the weight matrix and bias vector in the console alongside the inputs.

### Original prompt

```text
In examples/layer.js, add console.log statements for weights and biases immediately after the existing inputs log.

Update layer.md to match the revised source code and console output.

Run the example with Deno to verify it.

Preserve all explanations and illustrations. Record the prompt and results in prompts.md, then commit and push to GitHub.
```

### Results

Added the weight and bias logs immediately after the input log. The complete source listing and console output in [Chapter 8](layer.md) match the updated script and a fresh Deno run. The explanations and illustrations were preserved.

## Chapter 9: Labeling Neural Network Connections

**Date** December 8, 2026

**Purpose** Make the numerical network's weights and biases readable directly on the diagram.

### Original prompt

```text
Improve the numerical neural network diagram in Chapter 9 (`network.md`).



Modify `images/neural-network.svg` to follow the visual style of the weighted connections diagram in Chapter 8 (`layer.md`).

- Place each weight directly on its connection line, with a small gap in the line for the label.
- Layer 1, neuron 1: weights 0.2, 0.5, -0.3.
- Layer 1, neuron 2: weights 0.4, -0.2, 0.6.
- Layer 2: weights 0.3, 0.8.
- Display the biases beside their respective neurons: 0.1, -0.2, and 0.1.
- Retain the input values 1, 2, 3 and neuron outputs 0.4, 1.6, and 1.5.
- Retain the existing node colors and layer labels.
- Increase horizontal spacing if necessary to avoid overlapping labels and connections.
- Remove the redundant weight and bias descriptions beneath the diagram.

Keep the symbolic network diagram unchanged.



Verify that all weights are associated with the correct connections by comparing the diagram with `examples/network.js`.



Do not modify the JavaScript.



Record the prompt and results in `prompts.md`, then commit and push to GitHub.
```

### Results

Updated the [numerical diagram](images/neural-network.svg) with eight inline weights and three adjacent bias labels. Widened the diagram to keep labels clear of other connections and removed the redundant notes below. Verified the connection values against the script and the outputs against Deno. The symbolic diagram and JavaScript were preserved.

## Chapter 9: Choosing Activation Functions

**Date** December 8, 2026

**Purpose** Explain the mixed-activation experiment and distinguish learned parameters from choices about the architecture.

### Original prompt

````text
Update Chapter 9 (`network.md`) to include our new experiment with different activation functions.



Read the current `examples/network.js`, `lib/nn.js`, and `network.md`.



Add a section titled **Choosing Activation Functions**.



Explain:

- Activation functions are applied individually to each neuron, after calculating its weighted sum and adding its bias.
- In our implementation, all neurons within a layer share the same activation function.
- Different layers, including hidden layers, can use different activation functions.
- When an activation is omitted, our implementation defaults to ReLU.
- Our existing architecture already supports these choices without modifying `lib/nn.js`.

Include our new `mixedLayers` experiment from `examples/network.js`.



Explain why changing the output activation from ReLU to sigmoid changes the result from 1.5 to 0.8175744761936437, even though the weights and biases remain unchanged.



Create an SVG diagram named `images/mixed-activations.svg` showing a network with:

- 2 inputs
- Hidden layer 1: 3 neurons, ReLU
- Hidden layer 2: 3 neurons, Tanh
- Hidden layer 3: 2 neurons, ReLU
- Output layer: 1 neuron, Sigmoid

Clearly label each layer and its activation function. Follow our existing SVG visual conventions.



Introduce the distinction between parameters and hyperparameters:

- Parameters: weights and biases, learned during training.
- Hyperparameters: number of layers, number of neurons per layer, and choice of activation functions, generally chosen by the designer.

Update the complete source and console output sections.



Verify with `deno run examples/network.js`.



Expected output:
```css
layer1 [ 0.4, 1.5999999999999999 ]
layer2 [ 1.5 ]
network [ 1.5 ]
mixed activations [ 0.8175744761936437 ]
```

Preserve all existing explanations, diagrams, and relative links.



Do not modify the JavaScript or introduce additional dependencies.



Record the prompt and results in `prompts.md`, then commit and push to GitHub.
````

### Results

Added the mixed-activation walkthrough and architecture diagram to [Chapter 9](network.md). The live Deno output matched all four expected lines, and the chapter listing matches the existing local JavaScript. Included that JavaScript edit as written so the published example matches the chapter.

## Chapter 11: Loss Functions

**Date** December 8, 2026

**Purpose** Explain squared error and MSE, then use the loss to understand the effect of a single network weight.

### Original prompt

```text
We have completed the JavaScript experiments for Chapter 11 — Loss Functions.



Read `examples/loss.js`, `lib/nn.js`, `README.md`, `network.md`, and `random-networks.md`.



Create `loss.md`, following our existing chapter conventions.

### Explain our six experiments

1. Squared error for a single prediction.
2. Varying predictions with a fixed target.
3. Mean squared error (MSE) for vectors.
4. Evaluating the loss of our handwritten neural network.
5. Changing a single weight to reduce loss.
6. Calculating the optimal weight of 1.1125, achieving zero loss.

Include the source and explanations of `squaredError()` and `meanSquaredError()`, now exported from `lib/nn.js`.



Explain that MSE assumes prediction and target vectors of equal, nonzero length.

### Create educational SVG illustrations

- `images/loss-prediction.svg`: The squared error parabola for predictions from 0 to 10, with target 5.
- `images/network-loss.svg`: Our handwritten neural network, with weights on their connection lines, biases beside neurons, and the output and target feeding into the loss function.
- `images/loss-weight.svg`: Loss as a function of the adjustable weight, showing our five experimental values and the exact minimum at 1.1125.

Follow our existing SVG visual conventions.

### Additional explanations

Explain the nested array expression `layers[1].weights[0][1]`, including how it can be broken into three simpler statements using JavaScript references.



Include the algebra showing how we calculated the optimal weight:

- 2 = 0.4 × 0.3 + 1.6 × w + 0.1
- 2 = 0.22 + 1.6 × w
- w = (2 − 0.22) / 1.6 = 1.1125

Explain the distinction between manually changing a weight and automatically learning weights.



Emphasize that zero loss for this single example does not necessarily mean the network will make accurate predictions for other inputs.

### Verification and publication

- Include the complete current source of `examples/loss.js`.
- Run `deno run examples/loss.js` and include its actual console output.
- Explain the small floating-point differences.
- Verify all existing examples still run correctly.
- Update README chapter navigation, examples, and reusable module descriptions.
- Update the next chapter link in `random-networks.md`.
- End Chapter 11 with an introduction to Chapter 12 — Gradient Descent.
- Use clickable relative links throughout.
- Preserve our existing JavaScript implementation and educational philosophy.
- Record the prompt and results in `prompts.md`.
- Commit and push to GitHub.
```

### Results

Added and linked [Chapter 11](loss.md), with six worked experiments, three SVG illustrations, and the verified source and Deno output. The chapter explains the nested weight reference, the optimal weight calculation, floating-point differences, and why zero loss on one example does not establish generalization. All eleven examples ran in Deno. The existing JavaScript is included as written.

## Chapter 12: Gradient Descent

**Date** December 9, 2026

**Purpose** Explain numerical gradients and use a reusable training loop to adjust one network parameter.

### Original prompt

````text
We are ready to complete and publish Chapter 12: Gradient Descent of our AI Field Guide (AIGuide).

The current `examples/gradient.js` has been successfully tested with Deno. The existing `gradient.md` contains the introductory material but needs to be completed.

As always, favor clarity over efficiency, plain JavaScript, Deno, no external dependencies, and small, understandable functions.

### 1. Finalize the JavaScript

Review `examples/gradient.js`.

Move our two reusable functions into `lib/nn.js` and export them:

```js
gradient(problem, parameter, delta)
gradientDescent(problem, parameter, settings)
```

Update the imports in `examples/gradient.js`.

Preserve the existing experiments and their educational progression. Do not introduce new abstractions or change the algorithms unnecessarily.

Our three objects are an important part of the design:

- `problem`: inputs, layers, desired
- `parameter`: values, index
- `settings`: delta, learningRate, tolerance, maxSteps

Explain that the parameter's `values` array is a reference to an actual weight or bias array within the network.

### 2. Complete gradient.md

Preserve the existing introduction and extend the chapter to cover:

- The purpose of training a neural network.
- Our network's eight weights and three biases.
- Selecting one parameter while keeping the remaining ten fixed.
- Estimating a gradient using a small change, delta.
- Calculating the first gradient descent update.
- Repeated gradient descent.
- The effects of different values of delta.
- The effects of different learning rates, including slow convergence, rapid convergence, oscillation, and divergence.
- Extracting our reusable gradient and gradientDescent functions.
- Simplifying their interfaces using the three JavaScript objects.
- Automatic stopping using a loss tolerance and a maximum number of steps.
- Training a weight and training a bias using exactly the same functions and settings.

Explain that our gradient is a numerical approximation using forward finite differences. A smaller delta generally improves the approximation in this example, although excessively small values can cause floating-point problems.

Explain why we need maxSteps even when we have a tolerance.

Include readable code snippets, clickable relative links to the source files, and representative console output.

### 3. Include our verified experimental results

Initial network:

- Inputs: `[1, 2, 3]`
- Hidden layer outputs: `[0.4, 1.6]`
- Output: `[1.5]`
- Desired: `[2]`
- Loss: `0.25`

First gradient estimate:

- Original weight: `0.8`
- Delta: `0.001`
- Perturbed weight: `0.801`
- Perturbed output: `1.5016`
- Perturbed loss: `0.24840256`
- Estimated gradient: `-1.59744`

First gradient descent update:

- Learning rate: `0.1`
- Updated weight: `0.959744`
- Updated output: `1.7555904`
- Updated loss: `0.05973605257214`

Final training settings:

```js
const settings = {
    delta: 0.001,
    learningRate: 0.1,
    tolerance: 0.000001,
    maxSteps: 1000,
}
```

Final results:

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

Explain that both experiments start with the same original network. We restore the weight before training the bias.

Earlier experiments also demonstrated:

- Delta 0.01 produces a less accurate gradient approximation than delta 0.001 in our example.
- Learning rate 0.01 converges slowly.
- Learning rate 0.1 converges steadily.
- Learning rate 0.2 converges rapidly with small oscillations.
- Learning rate 0.4 diverges in our observed experiment.

Reproduce these experiments if needed to verify numerical results and generate diagrams. Do not invent console output.

### 4. Create SVG illustrations

Follow the visual style of our previous chapters. Place SVG files in `images/`.

Suggested illustrations:

- Our neural network showing inputs, weights, biases, and outputs, highlighting the adjustable weight.
- Estimating the gradient using two nearby points on the loss curve.
- Successive gradient descent steps along the loss curve.
- Comparing different learning rates.
- Comparing weight training and bias training, plotting loss against training steps.

Use actual experimental data where appropriate. Clearly label axes, values, and parameters. Make sure the diagrams are readable on GitHub and GitHub Pages.

### 5. Standardize terminology

We prefer `output` and `desired` over `prediction` and `target` when discussing our numerical neural network examples.

Update the argument names in `squaredError()` and `meanSquaredError()` in `lib/nn.js` accordingly.

Review `loss.md`, `examples/loss.js`, and `gradient.md` for consistency.

Do not change the underlying mathematics. The term next-token prediction is still appropriate when discussing language models.

### 6. Prepare for Chapter 13

Conclude Chapter 12 by explaining our remaining limitations:

- We are training only one parameter at a time.
- Numerical gradient estimation requires additional network evaluations.
- We are using only one training example.
- Backpropagation efficiently computes gradients for all the network's parameters.

Keep the actual implementation of backpropagation for Chapter 13.

### 7. Verify and publish

- Run every existing JavaScript example with Deno.
- Verify that moving the functions into lib/nn.js preserves our results.
- Verify both automatic stopping experiments.
- Check Markdown links, code snippets, SVG references, and navigation.
- Update README.md and chapter navigation as necessary.
- Record this prompt and your results in prompts.md, following our established practice.
- Commit and push the completed chapter to GitHub.

Report the files changed, diagrams created, test results, any problems encountered, and the commit hash.

Keep the chapter consistent with the educational style of our previous chapters. Our goal is to understand every line of code, not to build the most efficient neural network library.
````

### Results

Completed [Chapter 12](gradient.md), added five SVGs, and moved the two training helpers into [lib/nn.js](lib/nn.js). The gradient example output matched exactly before and after the move. The weight and bias reached the requested tolerance after 11 and 31 updates. Separate Deno runs confirmed the delta estimates and learning-rate behavior, including widening oscillations and an eventual ReLU plateau at rate 0.4. Updated loss terminology, example listings, links, and navigation. All twelve examples ran successfully.

## Chapter 13: Starting Backpropagation

**Date** December 10, 2026

**Purpose** Introduce the chain rule using the derivative of one neuron's loss with respect to its weight.

### Original prompt

````text
Start Chapter 13 of AIGuide: Backpropagation.



Create `backprop.md` as a work-in-progress chapter accompanying the current `examples/backprop.js`.



We are developing this chapter incrementally. Do not implement additional backpropagation functionality yet.



Include the following sections:

## 1. From Gradient Descent to Backpropagation

Explain the distinction between:

- Forward pass: calculate the output and loss.
- Backpropagation: calculate the gradients.
- Gradient descent: update the parameters.

Explain the difference between estimating gradients numerically, as in Chapter 12, and calculating derivatives directly.

## 2. Why Squared Error?

Explain why we square the error rather than simply subtracting the desired value from the output.



Compare signed error, absolute error and squared error using a table with desired = 2 and outputs from 0 through 5.



Explain the three advantages of squared error:

- Nonnegative loss.
- Greater penalties for large errors.
- A smooth derivative that approaches zero near the desired output.

Create `images/squared-vs-absolute-error.svg` showing both loss functions, with desired = 2.



Also add this explanation and diagram to Chapter 11, `loss.md`, where appropriate.

## 3. Our Simplified Neuron

Use our actual example:

- input = 2
- weight = 0.5
- bias = 0.1
- desired = 2
- output = 1.1
- loss = 0.81

Explain that we have deliberately omitted the activation function for now.

## 4. Understanding the Derivatives

Explain each expression and what variable it is differentiated with respect to.



Include a table containing:



Expression: (output - desired) \*\* 2\
With respect to: output\
Derivative: 2 \* (output - desired)\
Variable: lossGradient



Expression: input \* weight + bias\
With respect to: weight\
Derivative: input\
Variable: outputGradient



Expression: (input \* weight + bias - desired) \*\* 2\
With respect to: weight\
Derivative: 2 \* (input \* weight + bias - desired) \* input\
Variable: weightGradient



Explain partial derivatives and why the other variables are held constant.



Explain the analogy between output = input \* weight + bias and the straight-line equation y = mx + b.

## 5. The Chain Rule for Composite Functions

Introduce the standard mathematical notation:



If f(x) = h(g(x)), then f'(x) = h'(g(x)) \* g'(x).



Translate this notation into simple JavaScript functions g(), h(), f(), dg(), dh() and df().



Explain how substituting the output expression into the loss expression gives:
```javascript
const loss = (input * weight + bias - desired) ** 2
```

This is the complete expression whose derivative with respect to weight we are calculating.



Show how its derivative simplifies to:
```lua
2 * (output - desired) * input
```

And therefore:
```javascript
const weightGradient = lossGradient * outputGradient
```

Emphasize the distinction between local derivatives and the combined derivative.



Create `images/chain-rule.svg` illustrating the forward calculation and backward derivatives using our actual numerical values.

## 6. Verifying the Chain Rule

Explain the directGradient experiment in our current JavaScript example.



Show that weightGradient and directGradient both produce approximately -3.6.



Include the complete current backprop.js listing and actual Deno output.

## Additional requirements

- Follow the educational style of our existing chapters.
- Use readable mathematical notation and plain JavaScript.
- Include the diagrams using relative Markdown image links.
- Update gradient.md to explain the distinction between loss and its derivative.
- Update README.md with Chapter 13, marked as in progress.
- Add a clickable Next Chapter link from gradient.md to backprop.md.
- Include clickable links to the relevant chapters and source files.
- Preserve all existing educational content.
- Run examples/backprop.js with Deno and verify the results.
- Do not add new library functions yet.
- Record this complete prompt and a summary of the results in prompts.md.
- Commit and push to GitHub.
````

### Results

Started [Chapter 13](backprop.md) with the existing single-neuron example, its derivatives, and two SVGs. The forward-pass example gives an output of 1.1 and a loss of approximately 0.81. Deno reported the same value of `-3.5999999999999996` for both weight derivatives. Added the loss comparison to Chapter 11 and the distinction between loss and its derivative to Chapter 12. Linked the work-in-progress chapter from the README and Chapter 12. The example was included as written.

## Chapter 13: Training One and Two Neurons

**Date** December 10, 2026

**Purpose** Extend the chain-rule example to multiple parameter updates and explain how one loss supplies a gradient to hidden neurons.

### Original prompt

````text
Continue Chapter 13: Backpropagation in AIGuide.



Read the current `backprop.md` and both JavaScript examples:

- `examples/backprop.js`
- `examples/backprop-network.js`

Preserve the existing chapter content and extend it with the following material.

## 7. The Bias Gradient

Explain the derivative of output with respect to bias and why it is always 1 in our simplified neuron.



Show how the chain rule gives:
```javascript
const biasGradient = lossGradient * 1
```

Explain how we reuse lossGradient when calculating both parameter gradients.

## 8. Updating Both Parameters

Explain how gradient descent uses the gradients calculated by backpropagation.



Show the single-neuron experiment using a learning rate of 0.05.



Include a before-and-after table showing the weight, bias, output and loss.



Explain why we calculate all gradients before updating any parameters.

## 9. Repeated Training

Explain our single-neuron training loop.



Create an SVG showing the decreasing loss over ten training steps.



Explain the three stages of each training iteration:

- Forward pass
- Backpropagation
- Gradient descent

## 10. The Input Gradient

Explain the three local derivatives of:
```javascript
const output = input * weight + bias
```

Include a table showing the derivatives with respect to weight, bias and input.



Explain the three combined derivatives:
```javascript
const weightGradient = lossGradient * input
const biasGradient = lossGradient * 1
const inputGradient = lossGradient * weight
```

Explain that we use weight and bias gradients to update parameters, whereas we use the input gradient to propagate information backward to previous neurons.



We do not update the original training input.

## 11. Two Neurons in Sequence

Introduce `examples/backprop-network.js`.



Explain its forward pass, using our actual numerical values.



Create an SVG showing the two neurons, their weights, biases, outputs and final loss.



Emphasize that the output of the first neuron is the input of the second neuron.

## 12. Why We Need Only One Loss

This is an especially important section.



Explain that we have a desired value for the final output but no desired value for the hidden neuron's output.



Show how substituting output2 gives:
```javascript
const loss = (output1 * weight2 + bias2 - desired) ** 2
```

Differentiate this expression with respect to output1 and show how it simplifies to:
```javascript
const output1Gradient = lossGradient * weight2
```

Emphasize that we do not need a separate loss for the hidden neuron. We only need to know how its output affects the final loss.



Include this observation:



We specify what the network should accomplish, not how its individual neurons should accomplish it.

## 13. Backpropagation Through Both Neurons

Explain the backward calculation through Neuron 2 followed by Neuron 1.



Show all four parameter gradients and their numerical values.



Create an SVG showing the forward pass and the backward propagation of gradients through both neurons.

## 14. Training the Two-Neuron Network

Explain the simultaneous update of all four parameters.



Include before-and-after tables for the parameters, outputs and loss.



Explain the repeated training loop and create an SVG showing the decreasing loss.

## 15. What We Have Accomplished

Compare our three experiments:

| Example             | Gradient calculation | Parameters trained |
| ------------------- | -------------------- | ------------------ |
| gradient.js         | Numerical estimation | One at a time      |
| backprop.js         | Backpropagation      | Two together       |
| backprop-network.js | Backpropagation      | Four together      |

Explain that we have deliberately omitted activation functions and kept the calculations explicit rather than introducing arrays or reusable functions.

## Requirements

- Run both JavaScript examples with Deno.
- Verify all numerical results.
- Include the complete current source code and console output for both examples.
- Preserve existing educational content and diagrams.
- Use clickable relative links to source files and chapters.
- Store new SVG diagrams in `images/`.
- Keep Chapter 13 marked as a work in progress.
- Do not introduce activation functions or new library functions yet.
- Record this complete prompt and a summary of the results in `prompts.md`.
- Commit and push to GitHub.
````

### Results

Extended [Chapter 13](backprop.md) through two-neuron training, including the single-loss explanation, four new SVGs, and both complete scripts and console outputs. Verified the gradients, first updates, and ten decreasing logged losses per script in Deno. The chapter remains a work in progress, and both JavaScript examples are included as written.

## Publishing the Living Summary

**Date** December 10, 2026

**Purpose** Review and publish the unnumbered summary of our progress and verify its illustrations.

### Original prompt

```text
We've created a living summary of our progress in AIGuide.



The new files are:

- `summary.md`
- `images/summary-network.svg`
- `images/summary-training.svg`
- `images/summary-learning.svg`

Please:

1. Verify that all four files are present.
2. Review `summary.md` for technical accuracy.
3. Verify that the three SVGs render correctly and that all relative links are valid.
4. Preserve the existing text, organization and illustrations unless corrections are necessary.
5. Add a prominent link to `summary.md` near the top of `README.md`, titled "Summary: What We've Learned So Far".
6. Treat the summary as a living document, not a numbered chapter.
7. Record this complete prompt and a summary of the results in `prompts.md`.
8. Commit and push to GitHub.

Report any corrections, changes or verification problems.



Do not modify the existing chapters or JavaScript examples.
```

### Results

Verified all four files and all relative links in the summary and README. Rendered and inspected the three SVGs with macOS Quick Look after thumbnail generation initially failed inside the sandbox. Clarified the scope of the experiments, how weights can be initialized, the roles of gradients and inference, and how generalization is evaluated. Preserved the summary's organization and original illustrations. Added the unnumbered [summary link](summary.md) near the top of the README.

## Chapter 13: Backpropagation Through Activations

**Date** December 11, 2026

**Purpose** Show how activation derivatives change the backward pass and compare three activations from identical initial parameters.

### Original prompt

```text
Complete our backpropagation through activation functions example.

1. Move reluDerivative, sigmoidDerivative and tanhDerivative from examples/backprop-activation.js into lib/nn.js and export them. Place each derivative alongside its corresponding activation function.
2. Update the imports in examples/backprop-activation.js.
3. Move the three activation demonstration loops together at the beginning of the example, in the order ReLU, sigmoid, tanh.
4. Preserve the existing forward pass, backward pass, gradient descent and logging. Keep tanh as the selected activation.
5. Create backprop-activation.md, explaining:
   - Preactivation z.
   - The three activation derivatives.
   - The additional chain rule step introduced by activation functions.
   - The dying ReLU problem.
   - Selecting activation and activationDerivative as functions.
   - Comparing gradient descent with ReLU, sigmoid and tanh using identical initial values.
6. Include SVG illustrations of the three activation functions and their derivatives, and a diagram showing the forward and backward passes.
7. Run the example with each activation function and document the actual console results. Restore tanh as the default afterward.
8. Include the complete final JavaScript listing and clickable relative links. Update README.md and chapter navigation.

Preserve our educational style: simple JavaScript, readable code, numerical examples and explanations of every new concept.



Verify that all existing examples still work with Deno.



Record this prompt and its results in prompts.md, then commit and push to GitHub.
```

### Results

Moved the three derivative helpers alongside their activations in [lib/nn.js](lib/nn.js) and grouped the demonstration loops at the start of the example. Added a [Chapter 13 companion](backprop-activation.md) with the complete listing, four SVGs, and actual output for all three activation choices. ReLU's zero slope left both parameters unchanged at the given starting point. Sigmoid and tanh reduced loss after one update. Tanh remains the saved choice. All examples ran successfully with Deno.

## Learning: Putting It All Together

**Date** December 11, 2026

**Purpose** Bring the concepts, examples, and reusable functions for neural-network training into one reference.

### Original prompt

```text
Create a new reference chapter, learning-summary.md, titled "Learning: Putting It All Together".



This is a summary of everything we have learned about neural network training so far, not a new programming exercise.



Include:

1. A glossary explaining weights, biases, preactivation, activation, forward propagation, loss, derivatives, gradients, the chain rule, backpropagation, gradient descent and training.
2. An SVG diagram showing the complete training cycle:
   - Training data
   - Forward propagation
   - Loss calculation
   - Backpropagation
   - Gradient descent
   - Repeat with updated parameters
3. Emphasize the distinction between backpropagation, which calculates gradients, and gradient descent, which uses gradients to update parameters.
4. A table summarizing our progression through loss.js, gradient.js, backprop.js, backprop-network.js and backprop-activation.js, with clickable relative links to their examples and corresponding chapters.
5. A concise reference table of ReLU, sigmoid and tanh, their derivatives, output ranges and important properties.
6. The numerical comparison of the three activation functions from backprop-activation.md, using the verified results.
7. A summary of the reusable functions we have developed in lib/nn.js.
8. A brief preview of our next step: backpropagation through layers containing multiple neurons and multiple inputs.

Keep the summary concise and readable. Use existing diagrams where appropriate rather than duplicating them.



Add a prominent link to the summary in README.md and a link at the end of backprop-activation.md. Treat this as a reference chapter rather than renumbering our existing chapters.



Do not modify any JavaScript.



Verify all links, record the prompt and results in prompts.md, then commit and push to GitHub.
```

### Results

Added [Learning: Putting It All Together](learning-summary.md) as an unnumbered reference and linked it from the README and the activation companion. Extended the existing training-cycle SVG to show the training data and the return to the forward pass with updated parameters. Verified the relative links and heading anchors, the activation comparison against the existing verified table, and the coverage of all `lib/nn.js` exports. JavaScript was unchanged.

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

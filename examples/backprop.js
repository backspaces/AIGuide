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

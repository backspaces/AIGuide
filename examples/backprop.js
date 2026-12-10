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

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

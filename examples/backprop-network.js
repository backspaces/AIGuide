const input = 2
const desired = 2

const weight1 = 0.5
const bias1 = 0.1

const weight2 = 0.8
const bias2 = 0.2

// Forward pass
const output1 = input * weight1 + bias1
const output2 = output1 * weight2 + bias2

const loss = (output2 - desired) ** 2

console.log('input', input)
console.log('output1', output1)
console.log('output2', output2)
console.log('desired', desired)
console.log('loss', loss)

// Backpropagation through Neuron 2

// Derivative of loss with respect to output2
const lossGradient = 2 * (output2 - desired)

// Derivative of loss with respect to weight2
const weight2Gradient = lossGradient * output1

// Derivative of loss with respect to bias2
const bias2Gradient = lossGradient * 1

// Derivative of loss with respect to output1
const output1Gradient = lossGradient * weight2

console.log('loss gradient', lossGradient)
console.log('weight2 gradient', weight2Gradient)
console.log('bias2 gradient', bias2Gradient)
console.log('output1 gradient', output1Gradient)

// Backpropagation through Neuron 1

// Derivative of loss with respect to weight1
const weight1Gradient = output1Gradient * input

// Derivative of loss with respect to bias1
const bias1Gradient = output1Gradient * 1

console.log('weight1 gradient', weight1Gradient)
console.log('bias1 gradient', bias1Gradient)

// Gradient descent
const learningRate = 0.05

const updatedWeight1 = weight1 - learningRate * weight1Gradient
const updatedBias1 = bias1 - learningRate * bias1Gradient

const updatedWeight2 = weight2 - learningRate * weight2Gradient
const updatedBias2 = bias2 - learningRate * bias2Gradient

// Another forward pass
const updatedOutput1 = input * updatedWeight1 + updatedBias1
const updatedOutput2 = updatedOutput1 * updatedWeight2 + updatedBias2

const updatedLoss = (updatedOutput2 - desired) ** 2

console.log('learning rate', learningRate)
console.log('updated weight1', updatedWeight1)
console.log('updated bias1', updatedBias1)
console.log('updated weight2', updatedWeight2)
console.log('updated bias2', updatedBias2)
console.log('updated output1', updatedOutput1)
console.log('updated output2', updatedOutput2)
console.log('updated loss', updatedLoss)

console.log('repeated network training')

let w1 = weight1
let b1 = bias1
let w2 = weight2
let b2 = bias2

for (let i = 0; i < 10; i++) {
    // Forward pass
    const output1 = input * w1 + b1
    const output2 = output1 * w2 + b2
    const loss = (output2 - desired) ** 2

    // Backpropagation through Neuron 2
    const lossGradient = 2 * (output2 - desired)
    const weight2Gradient = lossGradient * output1
    const bias2Gradient = lossGradient * 1
    const output1Gradient = lossGradient * w2

    // Backpropagation through Neuron 1
    const weight1Gradient = output1Gradient * input
    const bias1Gradient = output1Gradient * 1

    console.log('step', i, 'output', output2, 'loss', loss)

    // Gradient descent
    w1 -= learningRate * weight1Gradient
    b1 -= learningRate * bias1Gradient
    w2 -= learningRate * weight2Gradient
    b2 -= learningRate * bias2Gradient
}

console.log('final weight1', w1)
console.log('final bias1', b1)
console.log('final weight2', w2)
console.log('final bias2', b2)

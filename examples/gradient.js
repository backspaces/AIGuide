import { network, meanSquaredError, gradient, gradientDescent } from '../lib/nn.js'

const inputs = [1, 2, 3]
const desired = [2]

const layers = [
    {
        weights: [
            [0.2, 0.5, -0.3],
            [0.4, -0.2, 0.6],
        ],
        biases: [0.1, -0.2],
    },
    {
        weights: [[0.3, 0.8]],
        biases: [0.1],
    },
]

// Initial network

const output = network(inputs, layers)
const loss = meanSquaredError(output, desired)

console.log('inputs', inputs)
console.log('desired', desired)
console.log('output', output)
console.log('loss', loss)

// Estimate the gradient

const weight = layers[1].weights[0][1]
const delta = 0.001

layers[1].weights[0][1] = weight + delta

const newOutput = network(inputs, layers)
const newLoss = meanSquaredError(newOutput, desired)

const estimatedGradient = (newLoss - loss) / delta

console.log('weight', weight)
console.log('new weight', weight + delta)
console.log('new output', newOutput)
console.log('new loss', newLoss)
console.log('gradient', estimatedGradient)

// First gradient descent step

const learningRate = 0.1

const updatedWeight = weight - learningRate * estimatedGradient

layers[1].weights[0][1] = updatedWeight

const updatedOutput = network(inputs, layers)
const updatedLoss = meanSquaredError(updatedOutput, desired)

console.log('learning rate', learningRate)
console.log('updated weight', updatedWeight)
console.log('updated output', updatedOutput)
console.log('updated loss', updatedLoss)

// Repeated gradient descent

console.log('repeated gradient descent')

for (let i = 0; i < 10; i++) {
    const weight = layers[1].weights[0][1]

    const output = network(inputs, layers)
    const loss = meanSquaredError(output, desired)

    layers[1].weights[0][1] = weight + delta

    const newOutput = network(inputs, layers)
    const newLoss = meanSquaredError(newOutput, desired)

    const gradient = (newLoss - loss) / delta

    layers[1].weights[0][1] = weight - learningRate * gradient

    console.log('step', i + 1, 'weight', weight, 'loss', loss)
}

console.log('final weight', layers[1].weights[0][1])
console.log('final output', network(inputs, layers))

// Define our problem, parameter, and settings

const problem = { inputs, layers, desired }

const parameter = {
    values: layers[1].weights[0],
    index: 1,
}

const settings = {
    delta: 0.001,
    learningRate: 0.1,
    tolerance: 0.000001,
    maxSteps: 1000,
}

// Test gradient

console.log('testing gradient function')

parameter.values[parameter.index] = 0.8

const g = gradient(problem, parameter, settings.delta)

console.log('gradient', g)
console.log('parameter', parameter.values[parameter.index])

// Train a weight

console.log('training a weight')

gradientDescent(problem, parameter, settings)

console.log('final weight', parameter.values[parameter.index])
console.log('final output', network(inputs, layers))

// Train a bias

console.log('training a bias')

// Restore the original weight
parameter.values[parameter.index] = 0.8

const bias = {
    values: layers[1].biases,
    index: 0,
}

gradientDescent(problem, bias, settings)

console.log('final bias', bias.values[bias.index])
console.log('final output', network(inputs, layers))

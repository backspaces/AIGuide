import { network, squaredError, meanSquaredError } from '../lib/nn.js'

const prediction = 3
const target = 5

console.log('prediction', prediction)
console.log('target', target)
console.log('squared error', squaredError(prediction, target))

console.log('varying predictions')

for (let p = 0; p <= 10; p++) {
    console.log('prediction', p, 'loss', squaredError(p, target))
}

const predictions = [3, 7, 2]
const targets = [5, 6, 2]

console.log('predictions', predictions)
console.log('targets', targets)
console.log('mean squared error', meanSquaredError(predictions, targets))

const inputs = [1, 2, 3]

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

const output = network(inputs, layers)
const desired = [2]

console.log('network inputs', inputs)
console.log('network output', output)
console.log('desired output', desired)
console.log('network loss', meanSquaredError(output, desired))

console.log('varying a weight')

for (const weight of [0.8, 0.9, 1.0, 1.1, 1.2]) {
    layers[1].weights[0][1] = weight

    const output = network(inputs, layers)
    const loss = meanSquaredError(output, desired)

    console.log('weight', weight, 'output', output, 'loss', loss)
}

layers[1].weights[0][1] = 1.1125 // calculated optimal weight

const bestOutput = network(inputs, layers)

console.log('optimal weight', layers[1].weights[0][1])
console.log('optimal output', bestOutput)
console.log('optimal loss', meanSquaredError(bestOutput, desired))

import { neuron, layer, network } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

console.log('inputs', inputs)

const output1 = neuron(inputs, weights[0], biases[0])
const output2 = neuron(inputs, weights[1], biases[1])

const outputs = [output1, output2]

console.log('outputs', outputs)

console.log('layer', layer(inputs, weights, biases))

const weights2 = [[0.3, 0.8]]

const biases2 = [0.1]

const layer1 = layer(inputs, weights, biases)
const layer2 = layer(layer1, weights2, biases2)

console.log('layer1', layer1)
console.log('layer2', layer2)

const layers = [
    { weights: weights, biases: biases },
    { weights: weights2, biases: biases2 },
]

console.log('network', network(inputs, layers))

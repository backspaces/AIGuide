import { layer, network, relu, sigmoid } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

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

const mixedLayers = [
    { weights: weights, biases: biases, activation: relu },
    { weights: weights2, biases: biases2, activation: sigmoid },
]

console.log('mixed activations', network(inputs, mixedLayers))

import { neuron, layer } from '../lib/nn.js'

const inputs = [1, 2, 3]

const weights = [
    [0.2, 0.5, -0.3],
    [0.4, -0.2, 0.6],
]

const biases = [0.1, -0.2]

console.log('inputs', inputs)
console.log('weights', weights)
console.log('biases', biases)

const output1 = neuron(inputs, weights[0], biases[0])
const output2 = neuron(inputs, weights[1], biases[1])

const outputs = [output1, output2]

console.log('outputs', outputs)

console.log('layer', layer(inputs, weights, biases))

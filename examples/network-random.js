import { layer, network, randomLayer, randomNetwork } from '../lib/nn.js'

const inputs = [1, 2, 3]

console.log('random layer', randomLayer(3, 2))

const dimensions = [3, 4, 2, 1]
const randomLayers = randomNetwork(dimensions)

console.log('dimensions', dimensions)
console.log('random network', randomLayers)
console.log('random output', network(inputs, randomLayers))

let values = inputs

for (const l of randomLayers) {
    values = layer(values, l.weights, l.biases)
    console.log('layer output', values)
}

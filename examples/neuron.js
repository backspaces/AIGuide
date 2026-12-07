import { dot } from '../lib/math.js'

const inputs = [1, 2, 3]
const weights = [0.2, 0.5, -0.3]
const bias = 0.1

console.log('inputs', inputs)
console.log('weights', weights)
console.log('bias', bias)

const weightedSum = dot(inputs, weights)
console.log('weighted sum', weightedSum)

const z = weightedSum + bias
console.log('z', z)

function relu(x) {
    return Math.max(0, x)
}

console.log('relu(-2)', relu(-2))
console.log('relu(0)', relu(0))
console.log('relu(2)', relu(2))

console.log('neuron output', relu(z))

function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}

console.log('neuron 1', neuron([1, 2, 3], weights, bias))
console.log('neuron 2', neuron([3, 2, 1], weights, bias))
console.log('neuron 3', neuron([1, 2, 6], weights, bias))

function sigmoid(x) {
    return 1 / (1 + Math.exp(-x))
}

function tanh(x) {
    return Math.tanh(x)
}

console.log('x, relu, sigmoid, tanh')
for (const x of [-2, -1, 0, 1, 2]) {
    console.log(x, relu(x), sigmoid(x), tanh(x))
}

console.log('neuron relu', neuron(inputs, weights, bias, relu))
console.log('neuron sigmoid', neuron(inputs, weights, bias, sigmoid))
console.log('neuron tanh', neuron(inputs, weights, bias, tanh))

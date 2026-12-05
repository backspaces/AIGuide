import { dot } from './math.js'

export function relu(x) {
    return Math.max(0, x)
}

export function sigmoid(x) {
    return 1 / (1 + Math.exp(-x))
}

export function tanh(x) {
    return Math.tanh(x)
}

export function neuron(inputs, weights, bias, activation = relu) {
    const z = dot(inputs, weights) + bias
    return activation(z)
}

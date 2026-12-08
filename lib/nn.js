import { dot, randomMatrix } from './math.js'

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

export function layer(inputs, weights, biases, activation = relu) {
    return weights.map((row, i) => {
        return neuron(inputs, row, biases[i], activation)
    })
}

export function network(inputs, layers) {
    for (const l of layers) {
        inputs = layer(inputs, l.weights, l.biases, l.activation)
    }
    return inputs
}

export function randomLayer(inputs, neurons) {
    return {
        weights: randomMatrix(neurons, inputs),
        biases: Array(neurons).fill(0),
    }
}

export function randomNetwork(dimensions) {
    const layers = []

    for (let i = 0; i < dimensions.length - 1; i++) {
        layers.push(randomLayer(dimensions[i], dimensions[i + 1]))
    }

    return layers
}

export function squaredError(prediction, target) {
    return (prediction - target) ** 2
}

export function meanSquaredError(predictions, targets) {
    let sum = 0

    for (let i = 0; i < predictions.length; i++) {
        sum += squaredError(predictions[i], targets[i])
    }

    return sum / predictions.length
}

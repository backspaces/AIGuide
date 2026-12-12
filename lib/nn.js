import { dot, randomMatrix } from './math.js'

export function relu(x) {
    return Math.max(0, x)
}

export function reluDerivative(x) {
    return x > 0 ? 1 : 0
}

export function sigmoid(x) {
    return 1 / (1 + Math.exp(-x))
}

export function sigmoidDerivative(x) {
    const s = sigmoid(x)
    return s * (1 - s)
}

export function tanh(x) {
    return Math.tanh(x)
}

export function tanhDerivative(x) {
    const t = tanh(x)
    return 1 - t * t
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

export function squaredError(output, desired) {
    return (output - desired) ** 2
}

export function meanSquaredError(outputs, desired) {
    let sum = 0

    for (let i = 0; i < outputs.length; i++) {
        sum += squaredError(outputs[i], desired[i])
    }

    return sum / outputs.length
}

export function gradient(problem, parameter, delta) {
    const { inputs, layers, desired } = problem
    const { values, index } = parameter

    const value = values[index]

    const output = network(inputs, layers)
    const loss = meanSquaredError(output, desired)

    values[index] = value + delta

    const newOutput = network(inputs, layers)
    const newLoss = meanSquaredError(newOutput, desired)

    values[index] = value

    return (newLoss - loss) / delta
}

export function gradientDescent(problem, parameter, settings) {
    const { inputs, layers, desired } = problem
    const { values, index } = parameter
    const { delta, learningRate, tolerance, maxSteps } = settings

    for (let i = 0; i <= maxSteps; i++) {
        const output = network(inputs, layers)
        const loss = meanSquaredError(output, desired)

        console.log('step', i, 'value', values[index], 'loss', loss)

        if (loss <= tolerance || i === maxSteps) break

        const g = gradient(problem, parameter, delta)

        values[index] -= learningRate * g
    }
}

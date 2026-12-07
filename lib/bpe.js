export function pairs(tokens) {
    const result = []

    for (let i = 0; i < tokens.length - 1; i++) {
        result.push([tokens[i], tokens[i + 1]])
    }

    return result
}

export function countPairs(tokens) {
    const counts = new Map()

    for (const pair of pairs(tokens)) {
        const key = pair.join(',')
        counts.set(key, (counts.get(key) ?? 0) + 1)
    }

    return counts
}

export function bestPair(counts) {
    let best
    let max = 0

    for (const [pair, count] of counts) {
        if (count > max) {
            best = pair
            max = count
        }
    }

    return best
}

export function merge(tokens, pair) {
    const [a, b] = pair.split(',')
    const result = []

    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] === a && tokens[i + 1] === b) {
            result.push(a + b)
            i++
        } else {
            result.push(tokens[i])
        }
    }

    return result
}

export function train(tokens, steps, minCount = 2) {
    const rules = []

    for (let i = 0; i < steps; i++) {
        const counts = countPairs(tokens)
        const best = bestPair(counts)

        if (best === undefined || counts.get(best) < minCount) break

        rules.push(best)
        tokens = merge(tokens, best)
    }

    return { tokens, rules }
}

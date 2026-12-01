const text = 'walking walked walker talking talked talker'
const tokens = [...text]
console.log('text', text)
console.log('tokens', tokens)

function pairs(tokens) {
    const result = []

    for (let i = 0; i < tokens.length - 1; i++) {
        result.push([tokens[i], tokens[i + 1]])
    }

    return result
}
console.log('pairs', pairs(tokens))

function countPairs(tokens) {
    const counts = new Map()

    for (const pair of pairs(tokens)) {
        const key = pair.join(',')
        counts.set(key, (counts.get(key) ?? 0) + 1)
    }

    return counts
}
const counts = countPairs(tokens)
console.log('counts', counts)

function bestPair(counts) {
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
const best = bestPair(counts)
console.log('best', best)

function merge(tokens, pair) {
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
const merged = merge(tokens, best)
console.log('merged', merged)

function train(tokens, steps, minCount = 2) {
    const rules = []

    for (let i = 0; i < steps; i++) {
        const counts = countPairs(tokens)
        const best = bestPair(counts)

        if (best === undefined || counts.get(best) < minCount) break

        rules.push(best)
        tokens = merge(tokens, best)
        console.log(best, tokens)
    }

    return { tokens, rules }
}
console.log('train start')
const trained = train(tokens, 15, 3)
console.log('trained tokens', trained.tokens)
console.log('learned rules', trained.rules)

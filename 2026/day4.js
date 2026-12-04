const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('4');
const codes = buffer.split('\n')

const getMin = (code) => {
    let min = code.length

    for (let l = code.length; l > 0; l--) {
        const chunks = aoc.chunk(code, l)
        r = []
        for (let c = 0; c < chunks[0].length; c++) {
            r.push('')
            for (const chunk of chunks) {
                r[r.length - 1] += chunk[c] || ''
            }
        }
        let low = true
        for (const row of r) {
            x = row.split('').filter(z => z != '?')
            y = x.filter(z => z != x[0])

            if (y.length > 0) {
                low = false
                break
            }
        }
        if (low) min = chunks[0].length
    }
    return min;
}


p1 = 0
for (const code of codes) {
    // console.log(code);
    min = getMin(code)
    p1 += min
}

p2 = getMin(codes.join(''))






console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 8027);
assert(p2 == 1696);

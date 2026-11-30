const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('11');
const l = buffer.split('\n');

let p1 = 0
let p2 = 0

const servers = {}
for (let i = 0; i < l.length; i++) {
    const [sv, out] = l[i].split(': ');
    servers[sv] = out.split(' ');
}

const cache = new Map();
const s = (curr, target) => {

    if (cache.has(`${curr}-${target}`)) return cache.get(`${curr}-${target}`);
    const outputs = servers[curr];
    if (curr === target) return 1;
    if (outputs === undefined) return 0;

    c = 0
    for (let i = 0; i < outputs.length; i++) {
        c += s(outputs[i], target);
    }
    cache.set(`${curr}-${target}`, c);
    return c

}

p1 = s('you', 'out');

a1 = s('svr', 'fft');
a2 = s('fft', 'dac');
a3 = s('dac', 'out');
a4 = s('svr', 'dac');
a5 = s('dac', 'fft');
a6 = s('fft', 'out');
p2 = (a1 * a2 * a3) + (a4 * a5 * a6);

// console.log(s('svr', 'out'));

console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 585);
assert(p2 == 349322478796032);

const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('3');
const batteries = buffer.split('\n').map(x => x.split(''));

p1 = 0
p2 = 0

const joltage = (nums, batteries) => {
    n = [...nums];
    digs = []
    for (let i = batteries - 1; i >= 0; i--) {
        l = n.slice(0, n.length - i);
        b = Math.max(...l);
        digs.push(b);
        n.splice(0, n.indexOf(b) + 1);
    }
    return parseInt(digs.join(''));
}

batteries.forEach(x => {
    nums = x.map(Number);    
    p1 += joltage(nums, 2);
    p2 += joltage(nums, 12);
});

console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 17694);
assert(p2 == 175659236361660);

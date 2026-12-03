const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('1');

const nums = buffer.split('\n');
const items = nums.map(x => (parseInt(x)))

const cnt = {}
for (let i = 0; i < items.length; i++) {
    if (cnt[items[i]])
        cnt[items[i]]++;
    else
        cnt[items[i]] = 1;
}

const sorted = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
// console.log(sorted);

const p1 = sorted[0][0] * sorted[1][0] * sorted[2][0];
const p2 = sorted[sorted.length-1][0] * sorted[sorted.length-2][0] * sorted[sorted.length-3][0];

console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 52416072);
assert(p2 == 21901376);

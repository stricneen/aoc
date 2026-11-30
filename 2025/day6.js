const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('6');

const l = buffer.split('\n');

p1 = 0
p2 = 0

// Part 1
const lines = l.map(line => line.split(' ').map(x => parseInt(x.trim())).filter(x => !isNaN(x)));
const fns = l[l.length - 1].split(' ').filter(x => x.length > 0);
for (let i = 0; i < lines[0].length; i++) {
    col = []
    for (let j = 0; j < lines.length - 1; j++) {
        col.push(lines[j][i]);
    }
    if (fns[i] == '*') p1 += aoc.product(col);
    if (fns[i] == '+') p1 += aoc.sum(col);
}

// Part 2
const l2 = l.map(line => line.split(''));;
nums = []
f = ''
for (let i = 0; i <= l2[0].length; i++) {

    c = Array(l2.length).fill([]);

    for (let j = 0; j < l2.length; j++) {
        c[j].push(l2[j][i]);
        if (l2[j][i] == '*' || l2[j][i] == '+') { f = l2[j][i]; }
    }

    n = parseInt(c.flat().slice(0, -1).join(''));

    if (isNaN(n)) {
        if (f == '*') p2 += aoc.product(nums);
        if (f == '+') p2 += aoc.sum(nums);
        nums = []
    } else {
        nums.push(n);
    }
}

console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 5316572080628);
assert(p2 == 11299263623062);

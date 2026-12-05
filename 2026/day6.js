const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('6');
const buttons = buffer.split(' ');

p1 = p2 = 0

console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 25445);
assert(p2 == 38265882);

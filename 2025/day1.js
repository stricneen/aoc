const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('1');

const cals = buffer.split('\n');
const turns = cals.map(x => (parseInt(x.slice(1)) * (x[0] == 'R' ? 1 : -1)));
console.log(turns);

pos = 50;
p1 = 0;
p2 = 0;

turns.forEach((val) => {

    // move = pos + val;
    complete_turns = 0 // Math.abs((pos + val) % 100);

    pos += val;
    if (pos % 100 == 0) { p1 += 1, p2 += 1 + complete_turns; }

    pos %= 100;
    if (pos < 0) pos += 100;

    // p2 += complete_turns;
});



console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 1040);
assert(p2 == 6027);

process.exit(0);
pos = 50;
p1 = 0;
p2 = 0;

const turn = cals.map(x => ([x[0], parseInt(x.slice(1)) ]));
turn.forEach(([dir, val]) => {

    if (val > 99) {
        missed = val % 100;
        turns = ((val - missed) / 100)
        val = val % 100;

        p2 += turns; // full turns
    }

    if (dir == 'L' && val > pos && pos != 0) p2 += 1; // crossed zero
    if (dir == 'R' && val + pos > 100) p2 += 1; // crossed zero

    // Turn the dial
    if (dir == 'R') pos += val;
    if (dir == 'L') pos -= val;
    pos = pos % 100;
    if (pos < 0) pos += 100;

    // console.log(dir, val, ':', pos)

    if (pos == 0) { p1 += 1 }
    if (pos == 0) { p2 += 1 }

});



console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 1040);
assert(p2 == 6027);

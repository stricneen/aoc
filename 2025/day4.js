const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('4');

const cals = buffer.split('\n');

p1 = 0
p2 = 0

const canAccess = (grid) => {
    const access = [];
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {

            if (grid[r][c] != '@') continue;
            const surr = aoc.allsurrounding(r, c, grid);

            rolls = surr.filter(x => x[0] == '@');
            if (rolls.length < 4) access.push([r, c]);

        }
    }
    return access;
}

while (true) {
    const fa = canAccess(cals);
    if (fa.length == 0) break;

    if (p1 == 0) p1 = fa.length;
    p2 += fa.length;

    fa.forEach(([r,c]) => {
        rw = cals[r].split('');
        rw[c] = '.';
        cals[r] = rw.join('');
    })
}













console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 1547);
assert(p2 == 8948);

const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('6');
const input = buffer.split('\n').map(x => x.split('-'));
p1 = p2 = 0

const lights = {}
// parse
for (const [l, c] of input) {
    const cs = c.split(',');
    for (const s of cs) {
        if (lights[Number(l)]) {
            lights[Number(l)].push(Number(s));
        } else {
            lights[Number(l)] = [Number(s)];
        }
        if (lights[Number(s)]) {
            lights[Number(s)].push(Number(l));
        } else {
            lights[Number(s)] = [Number(l)];
        }
    }
}

const isCorner = (key) => lights[key].length === 2;
const isEdge = (key) => lights[key].length === 3;
const isInner = (key) => lights[key].length === 4;

// find all corners
const corners = [];
for (const key in lights) {
    if (isCorner(key)) {
        corners.push(Number(key));
    }
}

// 4--9--2
// |  |  |
// 1--6--5
// |  |  |
// 3--8--7

// traverse an edge
const tl = corners[0];
const edge = [tl]
let current = lights[tl][0];
while (true) {
    edge.push(current);
    if (corners.includes(current)) break;
    for (const connections of lights[current]) {
        if (!edge.includes(connections) && (isEdge(connections) || isCorner(connections))) {
            current = connections;
            break;
        }
    }
}

// construct the grid
const seen = [...edge]
let grid = [edge];
while (seen.length < Object.keys(lights).length) {
    const cline = grid[grid.length - 1];
    grid.push([]);
    for (const key of cline) {
        const c = lights[key];
        for (const n of c) {
            if (seen.includes(n)) continue;
            grid[grid.length - 1].push(n);
            seen.push(n);
        }
    }
}

// Part 1: find the middle of the grid
const mid = Math.floor(grid.length / 2);
p1 = grid[mid][mid];

// 47,30
// 29,59
// 56,35


const isCorrectOrientation = (grid) => {
    const one = aoc.findInGrid(grid, x => x == 1);
    const two = aoc.findInGrid(grid, x => x == 2);
    const three = aoc.findInGrid(grid, x => x == 3);
    
    const os = [47 - one[0], 30 - one[1]] // offset

    // console.log('one', one[0] + os[0], one[1] + os[1])
    // console.log('two', two[0] + os[0], two[1] + os[1])
    // console.log('three', three[0] + os[0], three[1] + os[1])

    if (one[0] + os[0] == 47 && one[1] + os[1] == 30 && two[0] + os[0] == 29 && two[1] + os[1] == 59 && three[0] + os[0] == 56 && three[1] + os[1] == 35) {
        const ans = aoc.findInGrid(grid, x => x == 2026);
        return `${ans[0] + os[0]},${ans[1] + os[1]}`
    }
    return false;
}

// flip and rotate to find correct orientation
for (let i = 0; i < 4; i++) {

    p2 =isCorrectOrientation(grid);
    if (p2) break;
    grid = aoc.flipGridH(grid);
    p2 = isCorrectOrientation(grid);
    if (p2) break;
    grid = aoc.flipGridH(grid);

    grid = aoc.flipGridV(grid);
    p2 = isCorrectOrientation(grid);
    if (p2) break;
    grid = aoc.flipGridV(grid);

    grid = aoc.rotateGrid(grid);
}

// console.log(grid);


console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 1298);
assert(p2 == '44,57');

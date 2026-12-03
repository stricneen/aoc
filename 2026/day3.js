const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('3');
const prog = buffer.split('\n').map(x => x.split(''))
p1 = p2 = 0

// console.log(prog);

// console.log(aoc.printGrid(prog))

const trees = []
const treestr = []
for (let r = 0; r < prog.length; r++) {
    for (let c = 0; c < prog[r].length; c++) {
        if (prog[r][c] === '#') {
            trees.push([r, c]);
            treestr.push(`${r},${c}`);
        }
    }
}

// Number of squares origin r,c
const squares = ([r, c]) => {
    let count = 0;
    const onRow = trees.filter(([tr, tc]) => tr === r && tc > c);
    for (const [r1, c1] of onRow) {
        const dist = c1 - c;
        if (r + dist > prog.length - 1) continue;
        if (prog[r + dist][c] === '#' && prog[r + dist][c + dist] === '#') {
            count += 1;
        }
    }
    return count;
}

const diamonds = ([r, c]) => {
    let count = 0;
    const onCol = trees.filter(([tr, tc]) => tc === c && tr > r);
    for (const [r1, c1] of onCol) {
        const dist = (r1 - r) / 2;
        const [rCen, cCen] = [r + dist, c]
        if (treestr.includes(`${rCen},${cCen - dist}`) && treestr.includes(`${rCen},${cCen + dist}`)) {
            count += 1;
            // console.log(`Diamond found at centre: ${rCen},${cCen}`);
        }
    }
    return count;
}

const skew = ([r, c]) => {
    let count = 0;
    const onSkew = trees.filter(([tr, tc]) => tr > r && tc > c);

    for (const [r1, c1] of onSkew) {
        const dr = (r1 - r) / 2;
        const dc = (c1 - c) / 2;

        const rCen = r + dr;
        const cCen = c + dc;

        if (treestr.includes(`${rCen - dc},${cCen + dr}`) && treestr.includes(`${rCen + dc},${cCen - dr}`)) {
            count += 1;
            // console.log(`Skew found at centre: ${rCen},${cCen}`);
        }
    }


    return count;
}

squareCount = 0;
diamondCount = 0;
skewCount = 0;
for (const tree of trees) {
    squareCount += squares(tree);
    diamondCount += diamonds(tree);
    skewCount += skew(tree);
}

// console.log('squ', squareCount)
// console.log('dia', diamondCount)
// console.log('skew', skewCount)

p1 = squareCount;
p2 = diamondCount + skewCount;
// process.exit();


// p2 = dist
console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 277);
assert(p2 == 1103);


// 2052
// 1948 th
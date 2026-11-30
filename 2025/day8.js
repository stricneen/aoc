const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('8');

const l = buffer.split('\n').map(x => x.split(',').map(Number));

let p1 = 0
let p2 = 0

const distnance = ([ax,ay,az], [bx,by,bz]) => {
    return Math.sqrt(Math.pow(ax-bx,2) + Math.pow(ay-by,2) + Math.pow(az-bz,2));
}

const distances = (boxes) => {
    let dists = []
    for (let i = 0; i < boxes.length; i++) {
       for (let j = i+1; j < boxes.length; j++) {
            const d = distnance(boxes[i], boxes[j]);
            dists.push([d, boxes[i].join(','), boxes[j].join(','), boxes[i], boxes[j]]);
       }
    }
    return dists.sort((a,b) => a[0] - b[0]);
}

const dists = distances(l);
const curcuits = []

for (let i = 0; i <= 1000000; i++) {

    found = false;
    const [d, ai, bi, a, b] = dists[i];

    for (let j = 0; j < curcuits.length; j++) {
        if (curcuits[j].includes(ai) || curcuits[j].includes(bi)) {
            curcuits[j].push(...[ai,bi]);
            curcuits[j] = [...new Set(curcuits[j])];
            found = true;
            break;
        }
    }

    if (!found) {
        curcuits.push([ai, bi]);
    }

    // combine curcuits
    for (let x = 0; x < curcuits.length; x++) {
        for (let y = x+1; y < curcuits.length; y++) {
            if (aoc.intersect(curcuits[x], curcuits[y]).length > 0) {
                curcuits[x] = aoc.union(curcuits[x], curcuits[y]);
                curcuits.splice(y, 1);
            }
        }
    }

    if (i === 1000) {
        const ls = curcuits.map(x => x.length).sort((a,b) => b - a);
        p1 = ls[0] * ls[1] * ls[2];
    }

    if (curcuits.length == 1 && curcuits[0].length == l.length) {
        p2 = (a[0] * b[0]);
        break;
    }
}

console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 105952);
assert(p2 == 975931446);

const { assert } = require('console');
const aoc = require('./aoc');
const { cpSync } = require('fs');
const buffer = aoc.readfilePro('12');
const l = buffer.split('\n');

const presents = [[]]
const regions = []
for (let i = 0; i < l.length; i++) {
    if (l[i].length === 3) presents[presents.length - 1].push(l[i]);
    if (l[i].length === 0) presents.push([]);
    if (l[i].includes('x')) {
        const [dim, counts] = l[i].split(': ');

        const [dimx, dimy] = dim.split('x').map(Number);
        regions.push({ dimx, dimy, counts: counts.split(' ').map(x => Number(x)) });

    }
}
presents.pop();

// console.log(presents)
// console.log(regions)

// const pack = (presents, region) => {

//     console.log(presents);
//     console.log(region);
//     let grid = []
//     for (let i = 0; i < region.dimy; i++) {
//         let row = '.'.repeat(region.dimx).split('');
//         grid.push(row);
//     }

//     // can place them in x-3 * y-3 locations
//     // 3 rotations each wuth flipv and fliph

//     // generate the presents
//     const shapes = []
//     let cp = 1;
//     region.counts.forEach((count, i) => {
//         const s = presents[i];
//         for (let j = 0; j < count; j++) {

//             const n = []
//             for (let i = 0; i < s.length; i++) {
//                 // console.log(s[i])
//                 n.push(s[i].split('').map(x => x === '.' ? '.' : cp.toString()));
//                 // console.log(n);
//             }
//             aoc.printGrid(n);
//             console.log(n)
//             shapes.push(n);
//             cp += 1;
//         }
//     })

//     return false;
// }

const pack = (presents, region) => {

    console.log(presents);
    console.log(region);
    let grid = []
    let totalarea = region.dimx * region.dimy;
    console.log('Total area:', totalarea);

    p = 0
    for (let i = 0; i < region.counts.length; i++) {
        console.log(region.counts[i])

        pres = presents[i].join('').split('').filter(c => c === '#').length;
        p += pres * region.counts[i];
        
    }


    if (totalarea < p) return false;
    return true;
}


let p1 = 0
let p2 = 0

regions.forEach(region => {

    const canpack = pack(presents, region);
    if (canpack) p1 += 1;
    // process.exit();
})







console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 585);
assert(p2 == 349322478796032);

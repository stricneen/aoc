const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('9');

const l = buffer.split('\n').map(x => x.split(',').map(Number));
p1 = 0
p2 = 0

console.log(l);

// mx=0
// my=0
// for (let i = 0; i < l.length; i++) {
//     if (l[i][0] > mx) mx = l[i][0];
//     if (l[i][1] > my) my = l[i][1];
// }

// grid = [];
// for (let y = 0; y <= my; y++) {
//     row = [];
//     for (let x = 0; x <= mx; x++) {
//         if (l.findIndex(e => e[0] == x && e[1] == y) >= 0) {
//             row.push('#');
            
//         }else{
//         row.push('.');
//         }
//     }
//     grid.push(row);
// }




// console.log('max', mx, my);

hor = [];
ver = [];
for (let i = 0; i < l.length; i++) {
    let [x1, y1] = l[i % l.length];
    let [x2, y2] = l[(i + 1) % l.length];
    console.log(x1, y1, x2, y2);    

    if (x1 == x2) {
        // vertical
        ver.push([x1, Math.min(y1, y2), Math.max(y1, y2)]);
    }
    if (y1 == y2) {
        // horizontal
        hor.push([y1, Math.min(x1, x2), Math.max(x1, x2)])
    }
}

console.log(hor);
console.log(ver);


const isInside = (x, y) => {

    // is on horizontal edge
    for (let i = 0; i < hor.length; i++) {
        if (y == hor[i][0] && x >= hor[i][1] && x <= hor[i][2]) {
            return true;
        }
    }

    crossed = 0
    for (let i = 0; i < ver.length; i++) {
        // on vertical edge
        if (x == ver[i][0] && y >= ver[i][1] && y <= ver[i][2]) {
            return true;
        }
        if (x < ver[i][0] && y >= ver[i][1] && y <= ver[i][2]) {
            crossed += 1;
        }
    }
    return (crossed % 2) == 1;
}


// console.log(isInside(12,1));
// process.exit()

const allInside = (x1, y1, x2, y2) => {
    for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
        for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
            // console.log(x, y, isInside(x, y));
            if (!isInside(x, y)) {
                console.log('not inside', x, y);
                console.log()
                return false;
            }
        }
    }
    return true;
}

const crosses = (x1, y1, x2, y2, hor, ver) => {
    // check horizontal lines

    // 4 lines.  
    // does c1 r1 -> r2 cross any horizontal line?
    for (let i = 0; i < hor.length; i++) {

        [hr, hc1, hc2] = hor[i];
        [cc, cr1, cr2] = [x1, y1, y2];

        if (cr1 >= hr && cr2 >= hr && hc1 <= cc && hc2 >= cc) {
            return true;
        } 
        
        [cc, cr1, cr2] = [x2, y1, y2];
        if (cr1 >= hr && cr2 >= hr && hc1 <= cc && hc2 >= cc) {
            return true;
        }
        
    }

    for (let i = 0; i < ver.length; i++) {

        [hc, hr1, hr2] = ver[i];
        [cc, cr1, cr2] = [y1, x1, x2];

        if (cr1 >= hc && cr2 >= hc && hr1 <= cc && hr2 >= cc) {
            return true;
        } 
        
        [cc, cr1, cr2] = [y2, x1, x2];
        if (cr1 >= hc && cr2 >= hc && hr1 <= cc && hr2 >= cc) {
            return true;
        }
        
    }
    

    return false;
}


for (let i = 0; i < l.length; i++) {
    for (let j = i + 1; j < l.length; j++) {

        // checking rectangle formed by l[i] and l[j]
        [x1, y1] = l[i];
        [x2, y2] = l[j];

        area = (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
        if (area > p1) {
            p1 = area;
            // console.log('--->  new p1', p1);
                // console.log()
        }

        // console.log(x1, y1, x2, y2, allInside(x1, y1, x2, y2));

        if (area > p2) {

            if (!crosses(x1, y1, x2, y2, hor, ver)) {
            // console.log('che' , area, x1, y1, x2, y2);
                            p2 = area;
                console.log('--->  new p2', p2);
                console.log()
            }

            // if (allInside(x1, y1, x2, y2)) {
            //     p2 = area;
            //     console.log('--->  new p2', p2);
            //     console.log()
            // }
        }
    }
    // console.log('p2',p2);
    // console.log('done', i + 1, 'of', l.length);

}


console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 4764078684);
assert(p2 == 975931446);


// tl 28527037



// const sides = l.map((p, i) => [p, l[i + 1 === l.length ? 0 : i + 1]]);

// console.log(sides);

// const inRange = (a1, a2, b1, b2) =>
//     !(a1 <= b1 && a1 <= b2 && a2 <= b1 && a2 <= b2) &&
//     !(a1 >= b1 && a1 >= b2 && a2 >= b1 && a2 >= b2);

// const intersectSides = (a) => //[[x1, y1], [x2, y2]]) =>
//     console.log('checking sides', a) ||
//     sides.some(
//         ([[sx1, sy1], [sx2, sy2]]) =>
//             inRange(sy1, sy2, y1, y2) && inRange(sx1, sx2, x1, x2)
//     );


// console.log(l.find((p) => !intersectSides(p.slice(1))))

// process.exit()

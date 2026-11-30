const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('9');

const pts = buffer.split('\n').map(x => x.split(',').map(Number));
// p1 = 0
// p2 = 0

// console.log(l);

// areas = []


const area = (a, b) =>
    (Math.abs(a[0] - b[0]) + 1) * (Math.abs(a[1] - b[1]) + 1);

const pairs = pts
    .flatMap((a, i) => pts.slice(i + 1).map((b) => [area(a, b), a, b]))
    .toSorted((a, b) => b[0] - a[0]);

p1 = pairs[0][0];

const sides = pts.map((p, i) => [p, pts[i + 1 === pts.length ? 0 : i + 1]]);

const inRange = (a1, a2, b1, b2) =>
    !(a1 <= b1 && a1 <= b2 && a2 <= b1 && a2 <= b2) &&
    !(a1 >= b1 && a1 >= b2 && a2 >= b1 && a2 >= b2);

const intersectSides = ([[x1, y1], [x2, y2]]) =>
    sides.some(
        ([[sx1, sy1], [sx2, sy2]]) =>
            inRange(sy1, sy2, y1, y2) && inRange(sx1, sx2, x1, x2)
    );

p2 = pairs.find((p) => !intersectSides(p.slice(1)))[0];


console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 4764078684);
assert(p2 == 1652344888);


process.exit(0);


/**
 * Checks if two line segments intersect using the parametric equation method.
 * @param {number} x1 - X-coordinate of line 1, point A.
 * @param {number} y1 - Y-coordinate of line 1, point A.
 * @param {number} x2 - X-coordinate of line 1, point B.
 * @param {number} y2 - Y-coordinate of line 1, point B.
 * @param {number} x3 - X-coordinate of line 2, point C.
 * @param {number} y3 - Y-coordinate of line 2, point C.
 * @param {number} x4 - X-coordinate of line 2, point D.
 * @param {number} y4 - Y-coordinate of line 2, point D.
 * @returns {boolean} True if the segments intersect, false otherwise.
 */
function inters(x1, y1, x2, y2, x3, y3, x4, y4) {
    // Line 1 vector components
    const dx1 = x2 - x1;
    const dy1 = y2 - y1;

    // Line 2 vector components
    const dx2 = x4 - x3;
    const dy2 = y4 - y3;

    // Denominator for the system of equations (using a 2D cross product equivalent)
    // D = (dx1 * dy2 - dy1 * dx2)
    const D = dx1 * dy2 - dy1 * dx2;

    // Check for parallel or collinear lines
    if (D === 0) {
        // The lines are parallel (or collinear) and do not intersect in the general sense.
        // For a full solution, a separate collinear check would be needed, but
        // for distinct, non-collinear segments, we return false here.
        return false;
    }

    // Solve for parameter t (for line 1)
    const t_numerator = (x3 - x1) * dy2 - (y3 - y1) * dx2;
    const t = t_numerator / D;

    // Solve for parameter u (for line 2)
    const u_numerator = (x3 - x1) * dy1 - (y3 - y1) * dx1;
    const u = u_numerator / D;

    // Intersection occurs ONLY IF both parameters t and u are between 0 and 1 (inclusive).
    // The addition of a small epsilon (e.g., 1e-9) can help with floating point precision issues
    // if using strict < and > for endpoints, but for simplicity, we use the standard range here.
    const intersection = (t >= 0 && t <= 1) && (u >= 0 && u <= 1);
    
    return intersection;
}

const intersects = (a, b, c, dr, p, q, r, s) => {
    let det, gamma, lambda;
    det = (c - a) * (s - q) - (r - p) * (d - b);
    if (det === 0) {
        return false;
    } else {
        lambda = ((s - q) * (r - a) + (p - r) * (s - b)) / det;
        gamma = ((b - d) * (r - a) + (c - a) * (s - b)) / det;
        return (0 < lambda && lambda < 1) && (0 < gamma && gamma < 1);
    }
};

for (let i = 0; i < l.length; i++) {
    for (let j = i + 1; j < l.length; j++) {

        [x1, y1] = l[i];
        [x2, y2] = l[j];

        area = (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
        areas.push([area, Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)]);
        // if (area > p1) {
        //     p1 = area;
        // }
    }
}
areas.sort((a, b) => b[0] - a[0]);
p1 = areas[0][0];
console.log(areas);

// l.push(l[0]);

//               11        
//       2    7  01
//     ..............
//     .......#XXX#..
//     .......XXXXX..
//  3  ..@OOOOOOOXX..
//     ..OOOOOOOOXX..
//  5  ..OOOOOOOOXX..
//     .........XXX..
//  7  .........@X#..
//     ..............
//       x. y x y
//.      11 1 2 3


for (let i = 0; i < areas.length; i++) {
    const [area, x1, y1, x2, y2] = areas[i];


    // const inside = (x,y) => {
    //     return (x >= x1+1 && 
    //             x <= x2-1 && 
    //             y >= y1+1 && 
    //             y <= y2-1);
    // }
    
    cross = false;
    console.log('checking area', area, x1, y1, x2, y2);

    // check if any line crosses this area
    for (let j = 0; j < l.length - 1; j++) {

        const [sr, sc] = [Math.min(l[j][0], l[j+1][0]), Math.min(l[j][1], l[j+1][1])];  
        const [er, ec] = [Math.max(l[j][0], l[j+1][0]), Math.max(l[j][1], l[j+1][1])];

        console.log('line', sr, sc, er, ec);

        // 4 lines of the rect

//  50   2 1         11 1
// 
//       2 5         11 5

        i1 = inters(x1, y1, x2, y1, sr, sc, er, ec);
        i2 = inters(x1, y1, x1, y2, sr, sc, er, ec);
        i3 = inters(x1, y2, x2, y2, sr, sc, er, ec);
        i4 = inters(x2, y1, x2, y2, sr, sc, er, ec);

        console.log('  intersects', i1, i2, i3, i4);
        
        
        // if (i1 == true || i2 == true) {
        if (i1 == true || i2 == true || i3 == true || i4 == true) {
            console.log('intersects', sr, sc, er, ec);
            cross = true;
            break;
        }

    }
    
    if (cross === false) {
        p2 = area;
        console.log('found area', area);
        break;
    }

    // 7,1
    // 11,1
    // 11,7
    // 9,7
    console.log('')
}



console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 4764078684);
assert(p2 == 975931446);


// tl 28527037

// th 4588384997

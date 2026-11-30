const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('7');

const l = buffer.split('\n')
 
let p1 = 0
let p2 = 0

const p = (arr) => {
    pr = '';
    for (let i = 0; i < arr.length; i++) {
        pr += arr[i] + ' '.repeat(3 - arr[i].toString().length  );
    }
    console.log(pr);
}

let curr = Array(l[0].length).fill(0);
for (let r = 0; r < l.length; r+=2) {
    
    let next = Array(l[0].length).fill(0);

    for (let c = 0; c < l[0].length; c++) {

        if (l[r][c] == 'S') {
            next[c] += 1;
        }
        if (l[r][c] == '^') {
            next[c - 1] += curr[c];
            next[c + 1] += curr[c];
            
            if (curr[c] > 0) p1 += 1;
        }
        if (l[r][c] == '.') {
            next[c] += curr[c];    
        }

    }
    curr = next;
    // p(curr);
}


p2 = aoc.sum(curr);

console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 1585);
assert(p2 == 16716444407407);

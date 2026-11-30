const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('2');

const cals = buffer.split(',');
const ranges = cals.map(x => [parseInt(x.split('-')[0]), parseInt(x.split('-')[1])])

const chunkSubstr = (str, size) => {
  const numChunks = Math.ceil(str.length / size);
  const chunks = new Array(numChunks);
  for (let i = 0, o = 0; i < numChunks; ++i, o += size) {
    chunks[i] = str.substr(o, size);
  }
  return chunks;
}

const isValid = (str) => {
    return str.slice(0, str.length / 2) !== str.slice(str.length / 2);
}

const isValid2 = (str) => {
    for (let size = 1; size < str.length ; size++) {
        const r = chunkSubstr(str, size);
        if (r.every(x => x === r[0])) {
            return false;
        }
    }
    return true;
}


let p1 = 0
let p2 = 0
ranges.forEach(([x, y]) => {
    for (let i = x; i <= y; i++) {
        if (!isValid(i.toString())) p1 += i;
        if (!isValid2(i.toString())) p2 += i;
    }
});
console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 20223751480);
assert(p2 == 30260171216);
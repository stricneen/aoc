const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('5');

const lines = buffer.split('\n');
p1 = 0
p2 = 0

ranges = []
ing = []
for (let i = 0; i < lines.length; i++) {
    if (lines[i].indexOf('-') > -1) { ranges.push([parseInt(lines[i].split('-')[0]), parseInt(lines[i].split('-')[1])]); }
    else if (lines[i].length > 0) { ing.push(parseInt(lines[i])); }
}

for (let i = 0; i < ing.length; i++) {
    for (let j = 0; j < ranges.length; j++) {
        if (ing[i] >= ranges[j][0] && ing[i] <= ranges[j][1]) {
            p1 += 1;
            break;
        }
    }
}

const resolve = (arr) => {
    const r = []
    for (let i = 0; i < arr.length; i++) {
        const [s,e] = arr[i];

        if (r.length == 0) {
            r.push([s, e]);
            continue;
        }

        added = false;
        for (let j = 0; j < r.length; j++) {
            const [cs, ce] = r[j];
            if (s >= cs && e <= ce) { // fully contained
                added = true;
                break;
            } else if (s < cs && e > ce) { // fully contains existing range
                r[j] = [s, e];
                added = true;
                break;
            } else if (s < cs && e >= cs && e <= ce) { // overlaps start of existing range
                r[j][0] = s;
                added = true;
                break;
            } else if (s >= cs && s <= ce && e) { // overlaps end of existing range
                r[j][1] = e;
                added = true;
                break;
            }
        }
        
        if (!added) {
            r.push([s, e]);
        }
    }
    return r.length === arr.length ? r : resolve(r);
}

const r = resolve(ranges);
for (let i = 0; i < r.length; i++) {
    const [s, e] = r[i];
    p2 += (e - s + 1);
}


console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 567);
assert(p2 == 354149806372909);

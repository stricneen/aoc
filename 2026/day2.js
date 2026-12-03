const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('2');
const prog = buffer.split('');
p1 = p2 = 0

const lights = 'roygbvroygbv';
curr = 'r'
for (const instr of prog) {
    t = lights.substring(lights.indexOf(curr) + 1)
    next = t.indexOf(instr)
    curr = instr
    p1 += next + 1
}

prog2 = [...prog]
curr = 'r'
while (prog2.length > 0) {
    p2 += 6 * prog2.filter(num => num == curr).length
    prog2 = prog2.filter(num => num != curr)

    rem = [...new Set(prog2)]
    md = 0
    cc = curr
    for (const r of rem) {
        t = lights.substring(lights.indexOf(cc) + 1)
        console.log(`curr: ${cc}, r: ${r}, t: ${t}`)
        next = t.indexOf(r)
        console.log(`r: ${r}, next: ${next+1}`)
        if (next > md) {
            // d2 = next
            md = next
            curr = r
        }
    }
    console.log(`chosen: ${curr}, md: ${md}`)
    if (md>0)p2 += md+1
    i = prog2.indexOf(curr)
    prog2.splice(i,1)

    console.log(prog2)
    console.log('---', p2)
    console.log()
}
// p2 = dist
console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 3505);
assert(p2 == 5869);


//5870
//5865
const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('5');
const buttons = buffer.split(' ');

p1 = p2 = 0

const press = (current, key) => {

    const match = key.match(/\[(\d)\]/);
    if (match) {
        return parseInt(current.toString() + match[1], 10);
    }

    const match2 = key.match(/\[\*(\d)\]/);
    if (match2) {
        return current * match2[1]
    }

    const match3 = key.match(/\[\/(\d)\]/);
    if (match3) {
        return Math.floor(current / match3[1]);
    }

    const match4 = key.match(/\[(\d+)->(\d+)\]/);
    if (match4) {
        return parseInt(current.toString().replaceAll(match4[1], match4[2]), 10);
    }

    if (key === '[oct]') {
        return parseInt(current.toString(8), 10);
    }

    if (key === '[bksp]') {
        if (current.toString().length === 1) {
            return 0;
        } else {
            return parseInt(current.toString().slice(0, -1), 10);
        }
    }
    throw new Error(`Unknown key: ${key}`);
}

const getNumber = (keys) => {
    let curr = 0;
    for (const key of keys) {
        curr = press(curr, key);
    }
    return curr;
}

const perms = aoc.getPermsWithRepetition(buttons, 3);
const answers = [];
for (const perm of perms) {
    const a = getNumber(perm);
    if (answers.includes(a)) continue;
    answers.push(a);
}
p1 = aoc.sum(answers)


// part 2
const ans = [0];
curl = [...ans]
while (curl.length > 0) {
    next = []
    for (const a of curl) {
        for (const key of buttons) {
            const window = press(a, key);
            if (window.toString().length > 4) continue;
            if (ans.includes(window)) continue;
            ans.push(window);
            next.push(window);
        }
    }
    curl = next;
}
p2 = aoc.sum(ans)

console.log('Part 1 :', p1);
console.log('Part 2 :', p2);
assert(p1 == 25445);
assert(p2 == 38265882);

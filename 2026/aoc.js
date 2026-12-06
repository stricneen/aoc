const fs = require('fs'),
    path = require('path');

// Read file contents
exports.readfile = (fn) => {
    const fp = path.join(__dirname, `./data/${fn}`);
    return fs.readFileSync(fp).toString();
}

exports.readfilePro = (num) => {
    const arg = process.argv[2];
    const fp = path.join(__dirname, `./data/day${arg === 't' ? '' : num}.txt`);
    console.log(fp)
    return fs.readFileSync(fp).toString();
}

exports.objClone = (o) => JSON.parse(JSON.stringify(o))

// Write header
exports.header = (s) => {
    console.log();
    console.log(s);
    console.log('-'.repeat(s.length));
}

exports.dirs = {
    R: [0, 1],
    D: [1, 0],
    L: [0, -1],
    U: [-1, 0],
}

exports.dirsArr = [[0, 1], [1, 0], [0, -1], [-1, 0]]

// Check if input is a number
exports.isNumber = (s) => /^\d+$/.test(s);

// Sum a list
exports.sum = (l) => l.reduce((a, x) => x + a, 0);

// Product of list
exports.product = (l) => l.reduce((a, x) => x * a, 1);

// Create array range
exports.range = (s, e) => [...Array(Math.abs((e || 0) - s)).keys()].map(x => x + (e ? s : 0));

// aoc.p(10,10,"Text");
exports.p = (x, y, t) => {
    console.log("\0o33[" + y + ";" + x + "H" + t);
}

exports.cursorUp = (n = 1) => console.log(`\u001b[${n}A`);
exports.cursorDown = (n = 1) => console.log(`\0o33[${n}B`);
exports.cursorRight = (n = 1) => console.log(`\0o33[${n}C`);
exports.cursorLeft = (n = 1) => console.log(`\0o33[${n}D`);

// clear screen
exports.cls = () => console.clear() // console.log('\0o33[2J');

// Distinct string
exports.dedup_str = (s) => [...new Set(s.split(''))].join('');

// Distinct list
exports.dedup = (a) => [...new Set(a)];

// Remove duplicates from an array of objects
exports.dedupArray = (a) => {
    const x = a.map(x => JSON.stringify(x));
    const y = [...new Set(x)];
    return y.map(x => JSON.parse(x));
}

// Returns all pairs of elements from an array
exports.pairs = function* pairs(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            yield [arr[i], arr[j]]
        }
    }
}

// Print JSON
exports.pj = (m) => console.dir(m, { depth: null, colors: true }, 2); console.log('');

exports.group = (l, f) => {
    const def = x => x.length == 0;
    const fn = f || def;
    return l.reduce((a, x) => {
        if (fn(x)) {
            a.push([]);
            return a;
        } else {
            a[a.length - 1].push(x);
            return a;
        }
    }, [[]]);
}

exports.replaceAt = (str, index, replacement) => {
    return str.substring(0, index) + replacement + str.substring(index + replacement.length);
}

exports.findInGrid = (g, f) => {
    for (let i = 0; i < g.length; i++) {
        for (let j = 0; j < g[i].length; j++) {
            if (f(g[i][j])) {
                return [i, j]
            }
        }
    }
}

exports.findAllInGrid = (g, f) => {
    const r = []
    for (let i = 0; i < g.length; i++) {
        for (let j = 0; j < g[i].length; j++) {
            if (f(g[i][j])) {
                r.push([i, j])
            }
        }
    }
    return r
}

exports.copyGrid = (g) => {
    n = []
    for (let i = 0; i < g.length; i++) {
        n.push(g[i])
    }
    return n
}

exports.getCol = (sqr, n) => {
    t = ''
    // console.log(sqr.length)
    for (let i = 0; i < sqr.length; i++) {
        const element = sqr[i][n];
        // console.log(element)
        t += element
    }
    // console.log(t)\
    // console.log()
    return t
}


exports.getDiagNE = (a, i) => {
    let t = ''
    for (let j = 0; j <= i; j++) {
        if (a[i - j] && a[i - j][j]) {
            t += a[i - j][j]
        }
    }
    return t
}

exports.getDiagNW = (a, i) => {
    let t = ''
    for (let j = 0; j <= i; j++) {
        if (a[j] && a[j][a.length - i + j]) {
            t += a[j][a.length - i + j]
        }
    }
    return t
}

// .N.
// W.E
// .S.

// .E.
// N.S
// .W.

exports.rotateCounter = (a) => {
    const r = []
    for (let i = a[0].length - 1; i >= 0; i--) {
        // console.log(i, this.getCol(a, i))
        r.push(this.getCol(a, i));
    }
    return r;
}

exports.rotate = (a) => {
    const r = []

    for (let i = 0; i < a[0].length; i++) {
        // console.log(i)
        r.push(this.revStr(this.getCol(a, i)));

    }

    return r;
}

exports.flipv = (a) => {
    const r = []
    for (let i = a.length - 1; i >= 0; i--) {
        r.push(a[i]);
    }
    return r;
}

exports.fliph = (a) => {
    const r = []
    for (let i = 0; i < a.length; i++) {
        r.push(this.revStr(a[i]));
    }
    return r;
}

exports.rotateGrid = (grid) => {
    const next = []
    for (let i = 0; i < grid[0].length; i++) {
        next.push([])
    }
    for (let i = 0; i < grid.length; i++) {
        for (let j = grid[i].length - 1; j >= 0; j--) {
            next[i].push(grid[j][i]);
        }
    }
    return next;
}

exports.flipGridH = (grid) => {
    const next = []
    for (let j = grid.length - 1; j >= 0; j--) {
        next.push([...grid[j]]);
    }
    return next;
}

exports.flipGridV = (grid) => {
    const next = []
    for (let j = grid.length - 1; j >= 0; j--) {
        next.push([...grid[j]].reverse());
    }
    return next;
}


// Sort array of numbers
exports.sort_ints = (a) => a.sort((a, b) => a - b);

// Denary to binary
exports.denBin = (s) => (s >>> 0).toString(2);

exports.countBase = function* (base, to = -1) {
    upto = to < 0 ? base : to
    for (let i = 0; i < Math.pow(base, base); i++) {
        // console.log(i)
        f = i.toString(base).padStart(base, '0').split('')
        yield f;
    }
}

// Reverse string
exports.revStr = (s) => s.split('').reverse().join('');


exports.between = (data, s, e) => data.split(s)[1].split(e)[0];

// Intersect on array or string
exports.intersect = (a, b) => {
    const x = (typeof a === 'string') ? a.split('') : a;
    const y = (typeof b === 'string') ? b.split('') : b;
    return x.filter(v => y.includes(v))
}

exports.union = (a, b) => {
    return [...new Set([...a, ...b])]
}

// Chunks an array into chunkSize
exports.chunk = (array, chunkSize) => {
    const x = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        const chunk = array.slice(i, i + chunkSize);
        x.push(chunk)
    }
    return x;
}

// Generator for window over array
exports.window = function* (array, size) {
    let c = 0;
    while (c < array.length - size + 1) {
        yield array.slice(c, c + size);
        c += 1;
    }
}

// Returns all numbers from a string
exports.extractNums = (l) => {
    return t = [...l.matchAll(/[-+]?\d+/g)]
        .map(x => parseInt(x[0]))
}

// Same as above - no negatives
exports.extractStrictNums = (l) => {
    return t = [...l.matchAll(/\d+/g)]
        .map(x => parseInt(x[0]))
}

exports.createMapArray = () => {
    const imap = new Map();

    return {
        add: (key, val) => {
            if (imap.has(key)) {
                imap.set(key, [...imap.get(key), val])
            } else {
                imap.set(key, [val]);
            }
        },
        map: () => imap,
        keys: () => imap.keys(),
        get: (key) => imap.get(key),

    }
};

exports.printGrid = (a) => {
    console.log()
    a.forEach(element => {
        if (typeof element === 'string') {
            console.log(element);
        } else {
            console.log(element.join(''));
        }
    });
}

//recursive 
exports.lcm = (arr, idx = 0) => {
    const gcd = (a, b) => {
        if (a == 0)
            return b;
        return gcd(b % a, a);
    }

    if (idx == arr.length - 1) {
        return arr[idx];
    }
    let a = arr[idx];
    let b = this.lcm(arr, idx + 1);
    return (a * b / gcd(a, b));
}

exports.eqArr = (a1, a2) => {
    if (a1.length !== a2.length) return false;
    var i = a1.length;
    while (i--) {
        if (a1[i] !== a2[i]) return false;
    }
    return true
}

// ##### INT ARRAY FUNCS


exports.surrounding = (x, y, grid) => {
    const r = [[x - 1, y], [x + 1, y], [x, y + 1], [x, y - 1]]
    const s = []
    for (const [x1, y1] of r) {
        if (x1 >= 0 && x1 < grid.length && y1 >= 0 && y1 < grid[0].length) {
            s.push([grid[x1][y1], x1, y1])
        }
    }
    return s;
}

const eightDirs = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1]
];

// get all 8 surrounding cells
exports.allsurrounding = (x, y, grid) => {
    const s = []
    for (const [x1, y1] of eightDirs) {
        const dx = x + x1
        const dy = y + y1
        if (dx >= 0 && dx < grid.length && dy >= 0 && dy < grid[0].length) {
            s.push([grid[dx][dy], dx, dy])
        }
    }
    return s;
}


exports.ia_left = (x, y, arr) => {
    c = []
    for (let i = y; i >= 0; i--) {
        c.push(arr[x][i]);
    }
    return c
}


exports.ia_right = (x, y, arr) => {
    c = []
    for (let i = y; i < arr[x].length; i++) {
        c.push(arr[x][i]);
    }
    return c
}

exports.ia_up = (x, y, arr) => {
    c = []
    for (let i = x; i >= 0; i--) {
        c.push(arr[i][y]);
    }
    return c
}

exports.ia_down = (x, y, arr) => {
    c = [];
    for (let i = x; i < arr[0].length; i++) {
        c.push(arr[i][y]);
    }
    return c;
}

// combinations / perms

// return all combinations of k elements from arr
exports.getCombinations = (arr, k) => {
    if (k <= 0) return [[]];
    if (k > arr.length) return [];

    const result = [];

    function backtrack(startIndex, current) {
        if (current.length === k) {
            result.push([...current]);
            return;
        }

        for (let i = startIndex; i < arr.length; i++) {
            current.push(arr[i]);
            backtrack(i + 1, current);
            current.pop();
        }
    }

    backtrack(0, []);
    return result;
}

// return all permutations of k elements from arr
exports.getPermutations = (arr, k) => {
    if (k < 0 || k > arr.length) return [];
    if (k === 0) return [[]];

    const result = [];
    const used = new Array(arr.length).fill(false);

    function backtrack(current) {
        if (current.length === k) {
            result.push([...current]);
            return;
        }

        for (let i = 0; i < arr.length; i++) {
            if (used[i]) continue;

            used[i] = true;
            current.push(arr[i]);
            backtrack(current);
            current.pop();
            used[i] = false;
        }
    }

    backtrack([]);
    return result;
}

// return all permutations of k elements from arr with repetition
exports.getPermsWithRepetition = (items, length) => {
    if (length === 0) return [[]];
    if (items.length === 0) return [];

    const result = [];

    function backtrack(current) {
        if (current.length === length) {
            result.push([...current]);
            return;
        }

        for (const item of items) {
            current.push(item);
            backtrack(current);
            current.pop();
        }
    }

    backtrack([]);
    return result;
}
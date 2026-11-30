const { assert } = require('console');
const aoc = require('./aoc');
const buffer = aoc.readfilePro('10');
const l = buffer.split('\n').map(x => x.split(' '));

const solver = require('javascript-lp-solver')

machines = [];
for (let i = 0; i < l.length; i++) {
    const lights = l[i][0].split('').reduce((a,e) => {
        if (e == '#') a.push(true);
        if (e == '.') a.push(false);
        return a;
    }, []);

    btns = []
    for (let j = 1; j < l[i].length-1; j++) {
        b = l[i][j].replace('(','').replace(')','').split(',').map(Number);
        btns.push(b);
    }
    joltage = l[i][l[i].length-1].replace('{','').replace('}','').split(',').map(Number);
    machines.push([lights, btns, joltage]);
}

let p1 = 0
let p2 = 0

const pressLights = (state, btn) => {
    ns = [...state];
    for (let i = 0; i < btn.length; i++) {
        ns[btn[i]] = !ns[btn[i]];
    }
    return ns;
}

const runLights = (states, btns, lights, seen = [], depth = 1) => {
    n = []
    for (let i = 0; i < btns.length; i++) {
        for (let j = 0; j < states.length; j++) {
            np = pressLights(states[j], btns[i]);

            if (!seen.some(s => aoc.eqArr(s, np))) {
                seen.push(np);
                n.push(np);
            }
        }
    }

    // any winners ?
    for (let i = 0; i < n.length; i++) {
        if (aoc.eqArr(n[i], lights)) {
            return depth;
        }
    }

    return runLights(n, btns, lights, seen, depth+1);
}

const applyJoltage = (joltage, btns) => {
    nj = [...joltage]

    for (let i = 0; i < btns.length; i++) {
        nj[btns[i]] += 1;
    }

    return nj;
}

const notExceed = (a, b) => {
    for (let i = 0; i < a.length; i++) {
        if (a[i] > b[i]) return false;
    }
    return true;
}

const dedup = (oldStates, states) => {

    console.log(oldStates);

    for (let i = 0; i < states.length; i++) {
        


    }

    console.log(states);
    return states;

}


// x=0
const runJoltage = (states, btns, joltage) => {

    if (states.length == 0) {
        states = [[[...Array(joltage.length)].map(_ => 0), 0]];
    }

    // const kstates = states.map(x => [x[0].toString(), x[1]]);

    // console.log(kstates);
    // console.log();

    // dups = new Set();
    n = []
    for (let i = 0; i < btns.length; i++) {
        for (let j = 0; j < states.length; j++) {
  
            const [state, presses] = states[j];
            // console.log('state', state, 'presses', presses);
            const nj = applyJoltage(state, btns[i]);

            if (aoc.eqArr(nj, joltage)) { // found a match
                console.log(nj)
                console.log('Found match with presses');
                // process.exit(0);
                return presses + 1;
            }

            // [##.#] (0,1,3) (1,3) (1,2,3) (0,1,2) {28,47,29,27}
            
            if (notExceed(nj, joltage)) {
                // dups.add(nj.toString());

                // hasprev = kstates.find(x => nj.toString());

                n.push([nj, presses + 1]);
            }
        }
    }



    // x++
    // if (x > 2) {
    //     console.log('too deep');
    //     return Infinity;
    // }

    return runJoltage(dedup(states, n), btns, joltage);
}


const lp = (btns, joltage) => {

    console.log('btns', btns);  
    console.log('joltage', joltage);

    const model = {
        "optimize": "total_presses",
        "opType": "min",
        "constraints": {},
        "variables": {},
        "ints": []
    }
    
    // joltage 
    for(let i=0; i<joltage.length; i++) {
        model.constraints[`joltage_${i}`] = {"equal": joltage[i]};
    }

    // buttoms
    for (let i = 0; i < btns.length; i++) {
        const element = btns[i];
        console.log('button', i, element);
        model.variables[`btn_${i}`] = {"total_presses": 1};
        model.ints[`btn_${i}`] = 1;
        for (let j = 0; j < element.length; j++) {
            
            model.variables[`btn_${i}`][`joltage_${element[j]}`] = 1;
        
        }
    }

    console.log('model', model);
    const results = solver.Solve(model);

    console.log('results', results);

    if (results.feasible === false) {
        throw new Error('No feasible solution found');
    }

    return results.result;
}

m=1
machines.forEach(([lights, btns, joltage]) => {

    // console.log('lights', lights);  
    // console.log('btns', btns);

    // console.log('joltage', joltage);
    console.log(`machine ${m} of ${machines.length}`);
    init = [...lights].map(x => false);
    p1 += runLights([init],btns, lights)
    // p2 += runJoltage([], btns, joltage)
    // p1 += presses;
    p2 += lp(btns, joltage);

    // console.log('presses', presses);
    console.log();
    m++;

    
})


console.log('Part 1:', p1);
console.log('Part 2:', p2);

assert(p1 == 527);
assert(p2 == 975931446);

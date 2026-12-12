const input = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`
  .split("\n")
  .reverse();

let acc = 2026;

const ranges = [];

for (let line of input) {
  line = line.substr(6);
  const [op, conditional] = line.split(" if ");
  if (conditional) {
    let [_, sign, n] = conditional.split(" ");
    n = parseInt(n);
    if (sign === ">" && acc <= n) {
      continue;
    } else if (sign === "<" && acc >= n) {
      continue;
    }
  }

  let [accOrN, operator, accOrN2] = op.split(" ");
  if (accOrN === "acc") {
    acc = operator === "+" ? acc + parseInt(accOrN2) : acc - parseInt(accOrN2);
  } else {
    acc = operator === "+" ? acc + parseInt(accOrN) : parseInt(accOrN) - acc;
  }
}

console.log(acc);

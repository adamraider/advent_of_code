const SEED = "scqtfwkp";
const START = 100000000000000 + 1324;
const LENGTH = 16;

function generate(string, step = 1) {
  let newStr = string;
  const addition = string.substr(step - 1, step);
  for (let i = addition.length - 1; i >= 0; i--) {
    newStr += addition[i];
  }
  return newStr;
}

let str = SEED;
step = 0;
while (str.length < START + LENGTH) {
  str = generate(str, ++step);
}

const out = str.substr(START - 1, LENGTH);
console.log(out);

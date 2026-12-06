const fs = require("fs");
const path = require("path");
let output;
const input = fs
  .readFileSync(path.resolve(__dirname, "./input.txt"), {
    encoding: "utf8",
  })
  .split("\n");

const counts = {};

for (let i = 0; i < input.length; i++) {
  const n = input[i];
  counts[n] ||= 1;
  counts[n]++;
}

const sortedEntries = Object.entries(counts).sort((a, b) => a[1] - b[1]);

output = sortedEntries[0][0] * sortedEntries[1][0] * sortedEntries[2][0];

console.log(output);

const fs = require("fs");
const path = require("path");
const input = fs
  .readFileSync(path.resolve(__dirname, "./input.txt"), {
    encoding: "utf8",
  })
  .split("\n")
  .join("");

const inputs = "roygbv";

function expand(str, length) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += str[i % str.length];
  }
  return out;
}

function compare(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === "?" || b[i] === "?") continue;
    if (a[i] === b[i]) continue;
    return false;
  }
  return true;
}

const totalInstructions = findShortestInstructions(input).length;
console.log(totalInstructions);

function findShortestInstructions(barcode) {
  let shortest = "";
  let queue = [];
  for (let i = 0; i < inputs.length; i++) {
    queue.push(inputs[i]);
  }
  function buildInputs(start = "") {
    if (shortest.length && start.length > shortest.length) return;
    if (start.length > barcode.length) return;
    if (!compare(start, barcode)) return;
    if (compare(barcode, expand(start, barcode.length))) {
      shortest ||= start;
      console.log("FOUND", start);
      if (shortest.length > start.length) {
        shortest = start;
      }
    }
    for (let i = 0; i < inputs.length; i++) {
      queue.push(start + inputs[i]);
    }
  }
  while (queue.length > 0) {
    buildInputs(queue.shift());
  }
  return shortest;
}

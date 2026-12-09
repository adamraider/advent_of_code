const sampleInput = `7-8
6-9,8
1-4,6
8-3
5-7,6,2
9-2,4
3-1`;

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "./input.txt"), {
  encoding: "utf8",
});

const parsed = sampleInput.split("\n").map((line) => {
  const [origin, dests] = line.split("-");
  return [parseInt(origin), dests.split(",").map((d) => parseInt(d, 10))];
});

const lights = {};

// console.log(parsed);

for (let i = 0; i < parsed.length; i++) {
  const origin = parsed[i][0];
  const dests = parsed[i][1];
  lights[origin] ||= new Set();
  dests.forEach((d) => {
    lights[origin].add(d);
    lights[d] ||= new Set();
    lights[d].add(origin);
  });
}

console.log(lights);

const corners = Object.entries(lights).filter(([key, dests], index) => {
  return dests.size === 2;
});
console.log(corners);

const start = corners.pop();
corners.forEach((target) => {
  const visited = new Set();
  let pointer = start;
  while (pointer !== target)
    function traverse(start, distance) {
      visited.add(start);
      lights.get(start).forEach((n) => traverse(n));
    }
});

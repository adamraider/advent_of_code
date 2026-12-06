const fs = require("fs");
const path = require("path");
let output;
const input = fs.readFileSync(path.resolve(__dirname, "./input.txt"), {
  encoding: "utf8",
});

const DISTANCE_MAP = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

let distance = 0;

let currentWaypoint = "r";
for (let i = 0; i < input.length; i++) {
  const nextWaypoint = input[i];
  if (DISTANCE_MAP[currentWaypoint] < DISTANCE_MAP[nextWaypoint]) {
    distance += DISTANCE_MAP[nextWaypoint] - DISTANCE_MAP[currentWaypoint];
  } else {
    distance += 6 - DISTANCE_MAP[currentWaypoint] + DISTANCE_MAP[nextWaypoint];
  }
  currentWaypoint = nextWaypoint;
}

console.log(distance);

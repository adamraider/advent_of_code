// const input = `A is at 10606,13707
// B is +17,-161 from A
// C is -91,+60 from D
// E is at 10379,13888
// G is +0,-0 from H
// SHOVEL is between F and C
// F is at 9960,13817
// D is between E and B`.split("\n");

const fs = require("fs");
const path = require("path");
const input = fs
  .readFileSync(path.resolve(__dirname, "./input.txt"), {
    encoding: "utf8",
  })
  .split("\n");

const map = {};

for (let instruction of input) {
  const [location] = instruction.match(/^\w+/);
  if (map[location]) {
    console.log("DUPE", map[location].instruction);
    console.log("DUPE", instruction);
  }
  if (instruction.match(/is\ at/)) {
    const [, x, y] = instruction.match(/([0-9]+)\,([0-9]+)$/);
    map[location] = {
      resolved: true,
      instruction,
      x: parseInt(x),
      y: parseInt(y),
    };
  } else if (instruction.match(/from/)) {
    const [, x, y, from] =
      instruction.match(/(\+[0-9]+|-[0-9]+),(\+[0-9]+|-[0-9]+) from (\w+)$/) ??
      [];
    map[location] = {
      resolved: false,
      instruction,
      type: "from",
      xOffset: parseInt(x),
      yOffset: parseInt(y),
      from,
      deps: [from],
    };
  } else if (instruction.match(/between/)) {
    const [, refA, refB] = instruction.match(/between (\w+) and (\w+)/) ?? [];
    map[location] = {
      resolved: false,
      instruction,
      type: "between",
      refA,
      refB,
      deps: [refA, refB],
    };
  } else {
    throw new Error("not implemented");
  }
}

function resolveInstruction(instruction) {
  const inst = map[instruction];
  console.log(instruction, inst);
  if (!inst.resolved) {
    inst.deps.forEach(resolveInstruction);
    if (inst.type === "from") {
      inst.x = map[inst.from].x + inst.xOffset;
      inst.y = map[inst.from].y + inst.yOffset;
    }
    if (inst.type === "between") {
      const { x: xA, y: yA } = map[inst.refA];
      const { x: xB, y: yB } = map[inst.refB];
      inst.x = (xA + xB) / 2;
      inst.y = (yA + yB) / 2;
    }
    inst.resolved = true;
  }
  return map[instruction].x + "," + map[instruction].y;
}

const out = resolveInstruction("X");

console.log("Output: ", out);

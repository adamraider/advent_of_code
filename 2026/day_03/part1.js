const fs = require("fs");
const path = require("path");
const input = fs
  .readFileSync(path.resolve(__dirname, "./input.txt"), {
    encoding: "utf8",
  })
  .split("\n")
  .map((r) => r.split(""));

const TREE = "#";

console.log(input);

let squareCount = 0;

input.forEach((row, rowIndex) => {
  row.forEach((sq, colIndex) => {
    if (sq !== TREE) return;
    // Scan right
    const rightTrees = [];
    for (let i = colIndex + 1; i < row.length; i++) {
      const checking = row[i];
      if (checking === TREE) {
        rightTrees.push(i);
      }
    }

    // Check intersection squares.
    rightTrees.forEach((col) => {
      if (
        input[rowIndex + (col - colIndex)]?.[colIndex] === TREE &&
        input[rowIndex + (col - colIndex)]?.[col] === TREE
      ) {
        console.log("square", `(${rowIndex}, ${colIndex})`);
        squareCount++;
      }
    });
  });
});

console.log(squareCount);

const btns = "[oct] [1->9] [9] [/3] [0->5] [*9] [bksp] [*7] [4]".split(" ");
// const btns = "[9] [*9] [/2] [1->9] [oct] [bksp]".split(" ");
console.log(btns);

const nums = new Set();
const computed = new Set();
const toCompute = [0];

function compute(num, depth = 0) {
  computed.add(num);

  btns.forEach((btn) => {
    const out = pressButton(btn, num);
    const is4Digits = out.toString().length <= 4;
    if (is4Digits) nums.add(out);
    if (is4Digits && !computed.has(out)) {
      toCompute.push(out);
    }
  });
}
while (toCompute.length > 0) {
  compute(toCompute.shift());
}

console.log(
  "Sum of unique: ",
  nums.values().reduce((acc, curr) => acc + curr, 0),
);

export function pressButton(btn, input) {
  btn = btn.substr(1, btn.length - 2);
  if (btn === "oct") {
    return parseInt(input.toString(8), 10);
  }
  if (btn === "bksp") {
    return Math.floor(input / 10);
  }
  if (btn.startsWith("*")) {
    return input * parseInt(btn.substr(1));
  }
  if (btn.startsWith("/")) {
    return Math.floor(input / parseInt(btn.substr(1)));
  }
  if (btn.match(/->/)) {
    const [find, replace] = btn.match(/([0-9])/g);
    return parseInt(("" + input).replaceAll(find, replace), 10);
  }
  if (btn.match(/[0-9]*/)) {
    return input * 10 + parseInt(btn);
  }
  throw new Error("unimplemented button" + btn);
}

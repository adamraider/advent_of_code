import { test } from "node:test";
import assert from "node:assert/strict";
import { pressButton } from "./part1.js";

test("pressButton [9]", () => {
  assert.equal(pressButton("[9]", 0), 9);
  assert.equal(pressButton("[9]", 10), 109);
  assert.equal(pressButton("[9]", 23), 239);
  assert.equal(pressButton("[9]", 100), 1009);
  assert.equal(pressButton("[9]", 9), 99);
});

test("pressButton [*9]", () => {
  assert.equal(pressButton("[*9]", 0), 0);
  assert.equal(pressButton("[*9]", 10), 10 * 9);
  assert.equal(pressButton("[*9]", 23), 23 * 9);
  assert.equal(pressButton("[*9]", 100), 100 * 9);
  assert.equal(pressButton("[*9]", 9), 9 * 9);
});

test("pressButton [*7]", () => {
  assert.equal(pressButton("[*9]", 0), 0);
  assert.equal(pressButton("[*9]", 10), 10 * 9);
  assert.equal(pressButton("[*9]", 23), 23 * 9);
  assert.equal(pressButton("[*9]", 100), 100 * 9);
  assert.equal(pressButton("[*9]", 9), 9 * 9);
});

test("pressButton [/2]", () => {
  assert.equal(pressButton("[/2]", 0), 0);
  assert.equal(pressButton("[/2]", 10), 5);
  assert.equal(pressButton("[/2]", 23), 11);
  assert.equal(pressButton("[/2]", 100), 50);
  assert.equal(pressButton("[/2]", 9), 4);
});

test("pressButton [1->9]", () => {
  assert.equal(pressButton("[1->9]", 0), 0);
  assert.equal(pressButton("[1->9]", 10), 90);
  assert.equal(pressButton("[1->9]", 23), 23);
  assert.equal(pressButton("[1->9]", 100), 900);
  assert.equal(pressButton("[1->9]", 9), 9);
  assert.equal(pressButton("[1->9]", 1112), 9992);
});
test("pressButton [0->5]", () => {
  assert.equal(pressButton("[0->5]", 0), 5);
  assert.equal(pressButton("[0->5]", 10), 15);
  assert.equal(pressButton("[0->5]", 23), 23);
  assert.equal(pressButton("[0->5]", 100), 155);
  assert.equal(pressButton("[0->5]", 5), 5);
  assert.equal(pressButton("[0->5]", 1112), 1112);
});

test("pressButton [bksp]", () => {
  assert.equal(pressButton("[bksp]", 0), 0);
  assert.equal(pressButton("[bksp]", 10), 1);
  assert.equal(pressButton("[bksp]", 23), 2);
  assert.equal(pressButton("[bksp]", 100), 10);
  assert.equal(pressButton("[bksp]", 9), 0);
  assert.equal(pressButton("[bksp]", 1112), 111);
});

test("pressButton [oct]", () => {
  assert.equal(pressButton("[oct]", 0), 0);
  assert.equal(pressButton("[oct]", 493), 755);
});

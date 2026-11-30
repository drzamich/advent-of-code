import { readFileSync } from "node:fs";

const EXPECTED_TEST = 3121910778619;

const calc = (bank) => {
  const split = bank.split("").map(Number);
  const sorted = split.toSorted((a, b) => b - a);
  const max = sorted[0];
  const sec = sorted[1];
  const index = split.findIndex((x) => x === max);
  if (index === split.length - 1) {
    return Number(`${sec}${max}`);
  }
  const rest = split.slice(index + 1);
  const sec2 = Math.max(...rest);
  return Number(`${max}${sec2}`);
};

const solve = (data) => {
  let sum = 0;
  const banks = data.split("\n");
  for (const bank of banks) {
    const jol = calc(bank);
    console.log(jol);
    sum += jol;
  }
  // CODE HERE

  return sum;
};

const prodData = readFileSync("input3.txt", "utf8");
const testData = readFileSync("test3.txt", "utf8");

const solvedTest = solve(testData);
if (EXPECTED_TEST !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", EXPECTED_TEST);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  console.log(solve(prodData));
}

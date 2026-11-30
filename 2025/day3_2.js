import { readFileSync } from "node:fs";

const EXPECTED_TEST = 3121910778619;
const DIGITS = 12;

const calc = (bank, digs) => {
  if (bank.length === 1) {
    return bank[0];
  }
  if (digs === 1) {
    return Math.max(...bank);
  }
  if (bank.length === digs) {
    return bank.map((x) => x.toString()).join("");
  }
  const cut = bank.slice(0, -1 * digs + 1);
  const max = Math.max(...cut);

  const maxIndex = cut.findIndex((x) => x === max);

  const restArr = bank.slice(maxIndex + 1);
  const rest = calc(restArr, digs - 1);
  const prob = Number(`${max}${rest}`);
  return prob;
};

const solve = (data) => {
  let sum = 0;
  const banks = data.split("\n");
  for (const bank of banks) {
    const split = bank.split("").map(Number);
    const jol = calc(split, DIGITS);
    sum += Number(jol);
  }

  return sum;
};

const testData = readFileSync("test3.txt", "utf8");

const solvedTest = solve(testData);
if (EXPECTED_TEST !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", EXPECTED_TEST);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  const start = Date.now();
  const prodData = readFileSync("input3.txt", "utf8");
  console.log(solve(prodData));
  console.log("time: ", Date.now() - start, " ms");
}

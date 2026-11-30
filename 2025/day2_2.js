import { readFileSync } from "node:fs";

const EXPECTED_TEST = 4174379265;

const solve = (data) => {
  const isDouble = (val) => {
    const len = val.length;
    for (let div = 1; div < len; div++) {
      if (len % div === 0) {
        const part = val.slice(0, div);
        const repeated = part.repeat(len / div);
        if (val === repeated) {
          return true;
        }
      }
    }
    return false;
  };

  let sum = 0;

  const ranges = data.split(",");

  for (const range of ranges) {
    const [start, end] = range.split("-");
    for (let i = Number(start); i <= end; i++) {
      if (isDouble(i.toString())) {
        sum += Number(i);
      }
    }
  }

  return sum;
};

const prodData = readFileSync("input2.txt", "utf8");
const testData = readFileSync("test2.txt", "utf8");

const solvedTest = solve(testData);
if (EXPECTED_TEST !== solvedTest) {
  console.log("Wrong!");
  console.log("Expected: ", EXPECTED_TEST);
  console.log("Actual: ", solvedTest);
} else {
  console.log("CORRECT!");
  console.log(solve(prodData));
}

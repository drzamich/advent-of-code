import { readFileSync } from "node:fs";

const data = readFileSync("input2.txt", "utf8");
// const data = readFileSync("test2.txt", "utf8");

const ranges = data.split(",");

const isDouble = (val) => {
  const len = val.length;
  if (len % 2 === 0) {
    const half = len / 2;
    if (val.slice(half) === val.slice(0, half)) {
      return true;
    }
  }
  return false;
};

let sum = 0;

for (const range of ranges) {
  const [start, end] = range.split("-");
  for (let i = Number(start); i <= end; i++) {
    if (isDouble(i.toString())) {
      sum += Number(i);
    }
  }
}

console.log(sum);

import { doTask } from "./doTask.js";

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => row.split(""));

  const cols = rows[0].length;

  let nums: number[] = [];
  let operator = "";
  let sum = 0;

  for (let i = 0; i <= cols; i++) {
    const isSeparator = i === cols || rows.every((row) => row[i] === " ");
    if (isSeparator) {
      const isMultiply = operator === "*";
      const res = nums.reduce(
        (acc, cur) => {
          if (isMultiply) {
            return acc * cur;
          } else {
            return acc + cur;
          }
        },
        isMultiply ? 1 : 0
      );
      sum += res;
      nums = [];
      operator = "";
      continue;
    }
    if (!operator) {
      operator = rows.at(-1)[i];
    }

    let num = "";
    for (let j = 0; j < rows.length - 1; j++) {
      num = num + rows[j][i];
    }
    nums.push(Number(num));
  }

  return sum;
};

const wrongs = [];

doTask(6, solve, "\n\n", wrongs);

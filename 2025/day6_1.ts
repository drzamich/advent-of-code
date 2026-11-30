import { doTask } from "./doTask.js";

const solve = (data: string) => {
  let sum = 0;

  const rows = data
    .split("\n")
    .map((row) => row.trim())
    .map((row) => row.split(/\s+/i))
    .filter(Boolean);

  const cols = rows[0].length;

  for (let i = 0; i < cols; i++) {
    const operator = rows.at(-1)[i];
    let res = 0;
    for (let j = 0; j < rows.length - 1; j++) {
      const cur = Number(rows[j][i]);
      if (operator === "*") {
        res = (res || 1) * cur;
      } else {
        res += cur;
      }
    }
    sum += res;
  }

  return sum;
};

const wrongs = [];

doTask(6, solve, "\n\n", wrongs);

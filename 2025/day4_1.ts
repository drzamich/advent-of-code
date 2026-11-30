import { doTask } from "./doTask.js";

const solve = (data: string) => {
  const ROLL = "@";
  const MAX_ROLLS = 3;
  const rows = data.split("\n");
  const maxRows = rows.length - 1;
  const maxCols = rows[0].length - 1;
  let sum = 0;
  for (let i = 0; i <= maxRows; i++) {
    for (let j = 0; j <= maxCols; j++) {
      if (rows[i][j] === ROLL) {
        let curSum = 0;
        for (let a = i - 1; a <= i + 1; a++) {
          for (let b = j - 1; b <= j + 1; b++) {
            if (a === i && b === j) {
              continue;
            }
            if (a < 0 || a > maxRows || b < 0 || b > maxRows) {
              continue;
            }
            if (rows[a][b] === ROLL) {
              console.log("i:", i, "j:", j);

              curSum++;
            }
          }
        }
        if (curSum <= MAX_ROLLS) {
          sum++;
        }
      }
    }
  }

  return sum;
};

doTask(4, solve);

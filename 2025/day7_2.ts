import { doTask } from "./doTask.js";

const START = "S";
const SPLIT = "^";

const cache = {};

const process = (startIndex: number, rows: string[][], rowIndex): number => {
  const curRow = rows[0];
  console.log(rowIndex, startIndex);

  const nextRows = rows.slice(1);
  if (nextRows.length === 0) {
    return 1;
  }

  const id = `${startIndex}-${rowIndex}`;

  if (cache[id]) {
    return cache[id];
  }

  for (let col = 0; col < curRow.length; col++) {
    const el = curRow[col];
    if (col === startIndex) {
      if (el === SPLIT) {
        const res =
          process(col - 1, nextRows, rowIndex + 1) +
          process(col + 1, nextRows, rowIndex + 1);
        cache[id] = res;
        return res;
      } else {
        const res = process(col, nextRows, rowIndex + 1);
        cache[id] = res;
        return res;
      }
    }
  }

  return 0;
};

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => row.split(""));
  const startIndex = rows[0].findIndex((el) => el === START);

  return process(startIndex, rows.slice(1), 1);
};

const wrongs = [];

doTask(7, solve, "\n\n", wrongs);

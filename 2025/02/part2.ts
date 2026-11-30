import { doTask } from "../../doTask";

const YEAR = 2025;
const DAY = 2;
const PART = 2;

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

const wrongs: number[] = [];

doTask(YEAR, DAY, PART, solve, "\n\n", wrongs);

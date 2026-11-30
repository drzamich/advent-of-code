import { doTask } from "../../doTask";

const YEAR = 2025;
const DAY = 2;
const PART = 1;

const solve = (data: string) => {
  const ranges = data.split(",");

  const isDouble = (val: string) => {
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

  return sum;
};

const wrongs: number[] = [];

doTask(YEAR, DAY, PART, solve, "\n\n", wrongs);

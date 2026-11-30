import { doTask } from "./doTask.js";

const solve = (data: string) => {
  const [allRanges, allIds] = data.split("\n\n");
  const ranges = allRanges.split("\n");
  let sum = 0;

  const ids = allIds.split("\n").map(Number);
  for (const id of ids) {
    for (const range of ranges) {
      const [start, end] = range.split("-").map(Number);
      if (id >= start && id <= end) {
        sum++;
        break;
      }
    }
  }

  return sum;
};

doTask(5, solve, "\n\n\n");

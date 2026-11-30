import { doTask } from "./doTask.js";

const solve = (data: string) => {
  const ranges = data
    .split("\n\n")[0]
    .split("\n")
    .map((range) => range.split("-").map(Number));

  const sortedRanges = ranges.toSorted(([startA, endA], [startB, endB]) => {
    if (startA === startB) {
      return endA - endB;
    } else {
      return startA - startB;
    }
  });

  const mergedRanges = [[...sortedRanges[0]]];
  let curEnd = sortedRanges[0][1];

  for (let i = 1; i < sortedRanges.length; i++) {
    const [start, end] = sortedRanges[i];
    if (curEnd >= end) {
      continue;
    } else if (curEnd < end) {
      if (curEnd < start) {
        mergedRanges.push([start, end]);
      } else if (curEnd >= start) {
        mergedRanges.at(-1)[1] = end;
      }
      curEnd = end;
    }
  }

  const sum = mergedRanges.reduce((acc, [start, end]) => {
    const inRange = end - start + 1;
    return acc + inRange;
  }, 0);

  return sum;
};

const wrongs = [];

doTask(5, solve, "\n\n", wrongs);

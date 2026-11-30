import { doTask } from "./doTask";

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => row.split(",").map(Number));
  console.log(rows);

  let max = 0;

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const [x1, y1] = rows[i];
      const [x2, y2] = rows[j];
      const size = Math.abs(x1 - x2 + 1) * Math.abs(y1 - y2 + 1);
      max = Math.max(size, max);
    }
  }

  return max;
};

const wrongs = [];

doTask(9, solve, "\n\n", wrongs);

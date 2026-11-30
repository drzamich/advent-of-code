import { log } from "mathjs";
import { doTask } from "./doTask";

const solve = (data: string) => {
  const map: Record<string, string[]> = data.split("\n").reduce((map, row) => {
    const [start, outs] = row.split(": ");
    return {
      ...map,
      [start]: outs.split(" "),
    };
  }, {});

  const cache: Record<string, number> = {};

  const OBLIG_1 = "dac";
  const OBLIG_2 = "fft";
  const START = "svr";

  const calculate = (node: string, visited: string[]) => {
    const hasOblig1 = visited.includes(OBLIG_1);
    const hasOblig2 = visited.includes(OBLIG_2);
    const cacheKey = `${node}${hasOblig1}${hasOblig2}`
    if (cacheKey in cache) {
      return cache[cacheKey];
    }
    const outs = map[node];
    let total = 0;

    for (const out of outs) {
      if (visited.includes(out)) {
        continue;
      }
      if (
        out === "out" && hasOblig1 && hasOblig2

      ) {
        total++;
      } else if (out === "out") {
        total = total;
      } else {
        total += calculate(out, [...visited, out]);
      }
    }
    cache[cacheKey] = total;
    return total;
  };

  return calculate(START, [START]);
};

const wrongs = [];

doTask(11, solve, "\n\n", wrongs);

import { doTask } from "./doTask";

const solve = (data: string) => {
  const map: Record<string, string[]> = data.split("\n").reduce((map, row) => {
    const [start, outs] = row.split(": ");
    return {
      ...map,
      [start]: outs.split(" "),
    };
  }, {});

  console.log(map);

  // Data could take the connection from you to bbb, then from bbb to ddd, then from ddd to ggg, then from ggg to out.
  // Data could take the connection to bbb, then to eee, then to out.
  // Data could go to ccc, then ddd, then ggg, then out.
  // Data could go to ccc, then eee, then out.
  // Data could go to ccc, then fff, then out.

  const cache: Record<string, number> = {};

  const calculate = (node: string, visited: string[]) => {
    if (cache[node]) {
      return cache[node];
    }
    const outs = map[node];
    let total = 0;
    for (const out of outs) {
      console.log("checking", out);

      if (visited.includes(out)) {
        continue;
      }

      if (out === "out") {
        total += 1;
        continue;
      }
      if (cache[out]) {
        total += cache[out];
      } else {
        total += calculate(out, [...visited, out]);
      }
    }
    cache[node] = total;
    return total;
  };

  return calculate("you", ["you"]);
};

const wrongs = [];

doTask(11, solve, "\n\n", wrongs);

import { doTask } from "./doTask";

const START = 'svr'
const POINT1 = 'dac'
const POINT2 = 'fft'
const OUT = 'out'

const solve = (data: string) => {
  const map: Record<string, string[]> = data.split("\n").reduce((map, row) => {
    const [start, outs] = row.split(": ");
    return {
      ...map,
      [start]: outs.split(" "),
    };
  }, {});


  const calculate = (node: string, lastNode: string, visited: string[]) => {
    const cache: Record<string, number> = {};

    const calculateInner = (node: string, lastNode: string, visited: string[]) => {
      if(node in cache) {
        return cache[node]
      }
      const outs = map[node];
      let total = 0;
      for (const out of outs) {
        if (visited.includes(out)) {
          continue;
        }
        if (out === lastNode) {
          return 1
        } else {
          total += calculateInner(out, lastNode, [...visited, out]);
        }
      }
      cache[node] = total;
      return total;
    };

    return calculateInner(node, lastNode, visited)
  }

  const START_POINT1 = calculate(START, POINT1, [START, OUT, POINT2]);

  const START_POINT2 = calculate(START, POINT2, [START, OUT]);

  const POINT1_POINT2 = calculate(POINT1, POINT2, [START, OUT, POINT1])

  const POINT2_POINT1 = calculate(POINT2, POINT1, [START, OUT, POINT2])

  const POINT1_OUT = calculate(POINT1, OUT, [START, POINT1])

  const POINT2_OUT = calculate(POINT2, OUT, [START, POINT2])

  const part1 = START_POINT1 * POINT1_POINT2 * POINT2_OUT
  const part2 = START_POINT2 * POINT2_POINT1 * POINT1_OUT

  return part1 + part2;
};

const wrongs = [57849429300];

// 57849429300 -- too low

doTask(11, solve, "\n\n", wrongs);

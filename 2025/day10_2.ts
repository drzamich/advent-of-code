import { doTask } from "../doTask";
import { init } from "z3-solver";

const apply = (state: number[], button: number[]) => {
  const copy = [...state];
  button.forEach((ind) => {
    copy[ind] = copy[ind] + 1;
  });
  return copy;
};

const isSameState = (state, finalState) => {
  return state.every((el, index) => {
    return el === finalState[index];
  });
};

const isOver = (state, finalState) => {
  return state.some((el, index) => {
    return el > finalState[index];
  });
};

const getMinimalChanges = (
  initialState: number[],
  finalState: number[],
  buttons: number[][],
): number => {
  const triedStates = {};

  let states = [initialState];

  let hasFinal = false;
  let steps = 0;
  while (!hasFinal) {
    steps++;
    const newStates: number[][] = [];
    for (const state of states) {
      if (triedStates[JSON.stringify(state)]) {
        continue;
      }
      triedStates[JSON.stringify(state)] = 1;
      if (hasFinal) {
        break;
      }
      for (const button of buttons) {
        const applied = apply(state, button);
        if (isSameState(applied, finalState)) {
          hasFinal = true;
          break;
        } else if (isOver(applied, finalState)) {
          continue;
        } else {
          if (!isSameState(applied, state)) {
            newStates.push(applied);
          }
        }
      }
    }
    states = [...newStates];
  }
  console.count("done");

  return steps;
};

async function solveLinearSystemWithOptimization(A, b) {
  console.count("solving...");

  const { Context } = await init();
  const { Int, Optimize } = new Context("main");

  const solver = new Optimize();

  const numVars = A[0].length;
  const x = Array.from({ length: numVars }, (_, i) => Int.const(`x${i}`));

  for (const v of x) {
    solver.add(v.ge(0));
  }

  const sum = x.reduce((sum, v) => sum.add(v), Int.val(0));
  solver.minimize(sum);

  // Add equations
  for (let i = 0; i < A.length; i++) {
    let expr = Int.val(0);

    for (let j = 0; j < numVars; j++) {
      if (A[i][j] !== 0) {
        expr = expr.add(x[j].mul(A[i][j]));
      }
    }

    solver.add(expr.eq(b[i]));
  }

  const result = await solver.check();

  if (result !== "sat") {
    console.log("No solution");
    return null;
  }

  const model = solver.model();

  const solution = x.map((v) => Number(model.get(v).toString()));

  console.log("solution:", solution);

  return solution;
}

const getLinearEquations = (
  rows: { finalState: number[]; buttons: number[][] }[],
) => {
  return rows.reduce((acc, cur) => {
    const { buttons, finalState } = cur;
    const coefficients = finalState.map((_val, index) => {
      return buttons.map((button) => (button.includes(index) ? 1 : 0));
    });
    return [...acc, [coefficients, finalState]];
  }, []);
};

const solve = async (data: string) => {
  const rows = data.split("\n").map((row) => {
    const finalState = row
      .match(/\{(.+)\}/)?.[1]
      .split(",")
      .map(Number);

    const buttons = [...row.matchAll(/\(([0-9,]+)\)/g)].map((e) =>
      e[1].split(",").map(Number),
    );

    return { finalState, buttons };
  });

  const equations = getLinearEquations(rows);

  let s = 0;

  for (let i = 0; i < equations.length; i++) {
    const cur = equations[i];
    const solved = await solveLinearSystemWithOptimization(cur[0], cur[1]);
    const sum = solved?.reduce((acc, cur) => acc + cur, 0);
    s += sum;
  }

  return s;

  // return rows.reduce((acc, { finalState, buttons }) => {
  //   const initialState = finalState.map((e) => 0);
  //   const min = getMinimalChanges(initialState, finalState, buttons);
  //   return acc + min;
  // }, 0);
};

const wrongs = [21114];

// 21114 -- too high

doTask(10, solve, "\n\n", wrongs);

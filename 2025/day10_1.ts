import { doTask } from "./doTask";

const apply = (state: number[], button: number[]) => {
  const copy = [...state];
  button.forEach((ind) => {
    copy[ind] = copy[ind] ? 0 : 1;
  });
  return copy;
};

const isSameState = (state, finalState) => {
  return state.every((el, index) => {
    return el === finalState[index];
  });
};

const getMinimalChanges = (
  initialState: number[],
  finalState: number[],
  buttons: number[][]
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
        } else {
          if (!isSameState(applied, state)) {
            newStates.push(applied);
          }
        }
      }
    }
    states = [...newStates];
  }
  return steps;
};

const solve = (data: string) => {
  const rows = data.split("\n").map((row) => {
    const finalState =
      row
        .match(/\[(.+)\]/)?.[1]
        .split("")
        .map((el) => (el === "." ? 0 : 1)) ?? [];

    const buttons = [...row.matchAll(/\(([0-9,]+)\)/g)].map((e) =>
      e[1].split(",").map(Number)
    );

    return { finalState, buttons };
  });

  return rows.reduce((acc, { finalState, buttons }) => {
    const initialState = finalState.map((e) => 0);
    const min = getMinimalChanges(initialState, finalState, buttons);
    return acc + min;
  }, 0);
};

const wrongs = [];

doTask(10, solve, "\n\n", wrongs);

import { doTask } from "./doTask.js";

const START = "S";
const SPLIT = "^";
const BEAM = "|";
const solve = (data: string) => {
  const rows = data.split("\n").map((row) => row.split(""));
  let beams = Array(rows[0].length).fill("");

  let sum = 0;

  for (const row of rows) {
    let nextBeams = [...beams];
    row.forEach((el, index) => {
      if (el === START) {
        nextBeams[index] = BEAM;
      }
      if (el === SPLIT && beams[index] === BEAM) {
        sum++;
        nextBeams[index] = "";
        if (index > 0) {
          nextBeams[index - 1] = BEAM;
        }
        if (index < row.length - 1) {
          nextBeams[index + 1] = BEAM;
        }
      }
    });
    beams = [...nextBeams];
    console.log(beams);
  }
  return sum;
};

const wrongs = [];

doTask(7, solve, "\n\n", wrongs);

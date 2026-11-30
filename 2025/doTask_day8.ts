//@ts-ignore
import { readFileSync, existsSync } from "node:fs";

const CONNECTIONS_PROD = 1000;
const CONNECTIONS_TEST_SMALL = 10;
const CONNECTIONS_TEST_BIG = 10;

export const doTask = (
  dayNumber: number,
  solve: (data: string, coon: number) => number,
  answerSplit = "\n\n",
  wrongs: number[] = []
) => {
  let smallTestFile = "";
  if (existsSync(`test${dayNumber}_small.txt`)) {
    smallTestFile = readFileSync(`test${dayNumber}_small.txt`, "utf8");
  }
  const bigTestFile = readFileSync(`test${dayNumber}.txt`, "utf8");
  const [bigTestData, bigTestExpecString] = bigTestFile.split(answerSplit);

  const [smallTestData, smallTestExpectString] =
    smallTestFile?.split(answerSplit);
  const bigTestExpect = Number(bigTestExpecString);
  const smallTestExpect = Number(smallTestExpectString);
  const useSmallTest = smallTestData && smallTestExpect;
  let testData = useSmallTest ? smallTestData : bigTestData;
  const expect = useSmallTest ? smallTestExpect : bigTestExpect;
  const connerctions = useSmallTest
    ? CONNECTIONS_TEST_SMALL
    : CONNECTIONS_TEST_BIG;

  const testResult = solve(testData, connerctions);
  const solvedTest = expect === testResult;
  if (solvedTest) {
    console.log(`${useSmallTest ? "Small" : "Big"} test correct!`);
  } else {
    console.log(`${useSmallTest ? "Small" : "Big"} test wrong!`);
    console.log("Expected: ", expect);
    console.log("Actual: ", testResult);
    return;
  }
  if (solvedTest && useSmallTest) {
    const bigTestResult = solve(bigTestData, connerctions);
    const solved = bigTestExpect === bigTestResult;
    if (solved) {
      console.log("Big test correct!");
    } else {
      console.log("Big test wrong!");
      console.log("Expected: ", bigTestExpect);
      console.log("Actual: ", bigTestResult);
      return;
    }
  }

  const start = Date.now();
  const prodData = readFileSync(`input${dayNumber}.txt`, "utf8");
  const prodRes = solve(prodData, CONNECTIONS_PROD);
  if (wrongs.includes(prodRes)) {
    console.log("Tests passed but prod result is wrong");
    console.log(prodRes);
  } else {
    console.log("New prod result!");
    console.log(prodRes);
    console.log("time: ", Date.now() - start, " ms");
  }
};

//@ts-ignore
import { readFileSync, existsSync } from "node:fs";

export const doTask = async (
  year: number,
  dayNumber: number,
  part: 1 | 2,
  solve: (data: string) => number,
  answerSplit = "\n\n",
  wrongs: number[] = [],
) => {
  const basePath = `./${year}/${dayNumber.toString().padStart(2, "0")}`;
  let smallTestFile = "";
  const smallTestFilePath = `./${year}/${dayNumber}/test${dayNumber}_small.txt`;
  if (existsSync(smallTestFilePath)) {
    smallTestFile = readFileSync(smallTestFilePath, "utf8");
  }
  const bigTestFile = readFileSync(`${basePath}/test${part}.txt`, "utf8");
  const [bigTestData, bigTestExpecString] = bigTestFile.split(answerSplit);

  const [smallTestData, smallTestExpectString] =
    smallTestFile?.split(answerSplit);
  const bigTestExpect = Number(bigTestExpecString);
  const smallTestExpect = Number(smallTestExpectString);
  const useSmallTest = smallTestData && smallTestExpect;
  let testData = useSmallTest ? smallTestData : bigTestData;
  const expect = useSmallTest ? smallTestExpect : bigTestExpect;

  const testResult = await solve(testData);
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
    const bigTestResult = await solve(bigTestData);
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
  const prodData = readFileSync(`${basePath}/input.txt`, "utf8");
  const prodRes = await solve(prodData);
  if (wrongs.includes(prodRes)) {
    console.log("Tests passed but prod result is wrong");
    console.log(prodRes);
  } else {
    console.log("New prod result!");
    console.log(prodRes);
    console.log("time: ", Date.now() - start, " ms");
  }
};

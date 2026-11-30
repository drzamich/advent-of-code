import { doTask } from "./doTask_day8";

type Position = [number, number, number];

const getDistance = (posA: Position, posB: Position) => {
  return Math.sqrt(
    Math.pow(posA[0] - posB[0], 2) +
      Math.pow(posA[1] - posB[1], 2) +
      Math.pow(posA[2] - posB[2], 2)
  );
};

const getId = (pos: Position) => `${pos[0]},${pos[1]},${pos[2]}`;
const getConnectionId = (posA: Position, posB: Position) =>
  getId(posA) + " - " + getId(posB);

const solve = (data: string, maxConnections: number) => {
  const distanceMap = {};
  const distances: number[] = [];

  const rows = data
    .split("\n")
    .map((row) => row.split(","))
    .map((row) => row.map((a) => (a ? Number(a) : 0))) as Position[];

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const posA = rows[i];
      const posB = rows[j];
      const distance = getDistance(posA, posB);

      distances.push(distance);

      if (distanceMap[distance]) {
        distanceMap[distance].push(getConnectionId(posA, posB));
      } else {
        distanceMap[distance] = [getConnectionId(posA, posB)];
      }
    }
  }

  const sortedDistances = [...new Set(distances)].sort((a, b) => a - b);

  const idToCircuit: Record<string, number> = {};

  const circuitsLength: Record<number, number> = {};

  let curCircuitID: number = 1;

  let connectionsMade = 0;

  let breakMain = false;
  for (const distance of sortedDistances) {
    if (breakMain) {
      break;
    }
    for (const pair of distanceMap[distance]) {
      const [idA, idB] = pair.split(" - ");
      const circuitA = idToCircuit[idA];
      const circuitB = idToCircuit[idB];
      if (!circuitA && !circuitB) {
        idToCircuit[idA] = curCircuitID;
        idToCircuit[idB] = curCircuitID;
        circuitsLength[curCircuitID] = 2;
        curCircuitID++;
      } else if (circuitA && circuitB && circuitA !== circuitB) {
        for (const id of Object.keys(idToCircuit)) {
          if (idToCircuit[id] === circuitB) {
            idToCircuit[id] = circuitA;
          }
        }
        circuitsLength[circuitA] =
          circuitsLength[circuitA] + circuitsLength[circuitB];
        circuitsLength[circuitB] = 0;
      } else if (circuitA && circuitA === circuitB) {
      } else if (circuitA && !circuitB) {
        const circuitId = circuitA;
        circuitsLength[circuitId] = circuitsLength[circuitId] + 1;
        idToCircuit[idB] = circuitId;
      } else if (circuitB && !circuitA) {
        const circuitId = circuitB;
        circuitsLength[circuitId] = circuitsLength[circuitId] + 1;
        idToCircuit[idA] = circuitId;
      } else {
        console.log("WHY AM I HERE");
      }

      connectionsMade++;
      if (connectionsMade === maxConnections) {
        breakMain = true;
        break;
      }
    }
  }
  const biggestCircuits = Object.values(circuitsLength).sort((a, b) => b - a);

  return biggestCircuits[0] * biggestCircuits[1] * biggestCircuits[2];
};

const wrongs = [193011, 130200];

doTask(8, solve, "\n\n", wrongs);

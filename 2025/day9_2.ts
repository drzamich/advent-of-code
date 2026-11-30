import { doTask } from "./doTask";
import { writeFile } from "node:fs";
import { Buffer } from "node:buffer";

const getSize = (x1: number, x2: number, y1: number, y2: number): number => {
  return (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
};

type Point = [number, number];
type Plane = number[][];

const compressPoints = (points: Point[]) => {
  const xs = new Set<number>();
  const ys = new Set<number>();

  for (const [x, y] of points) {
    xs.add(x);
    ys.add(y);
  }

  const originalToNewMapX: Record<number, number> = {};
  const originalToNewMapY: Record<number, number> = {};
  const sortedX = [...xs].sort((a, b) => a - b);
  const sortedY = [...ys].sort((a, b) => a - b);

  const compressedPoints = points.reduce((acc, cur, index): Point[] => {
    const [x, y] = cur;
    const xIndex = sortedX.findIndex((e) => x === e);
    const yIndex = sortedY.findIndex((e) => y === e);

    originalToNewMapX[x] = xIndex;
    originalToNewMapY[y] = yIndex;

    return [...acc, [xIndex, yIndex]];
  }, []);

  return { compressedPoints, originalToNewMapX, originalToNewMapY };
};

const generatePlane = (point: Point[]): Plane => {
  const maxX = point.reduce((acc: number, cur: Point) => {
    const [x, y] = cur;
    return Math.max(acc, x);
  }, 0);

  const maxY = point.reduce((acc: number, cur: Point) => {
    const [x, y] = cur;
    return Math.max(acc, y);
  }, 0);

  const rows = maxY + 1;
  const columns = maxX + 1;

  return Array(rows)
    .fill(0)
    .map((e) => Array(columns).fill(0));
};

const fillPlane = (plane: Plane, points: Point[]) => {
  const copy = structuredClone(plane);
  const rows = plane.length;
  const cols = plane[0].length;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const hasCorner = points.some(([x1, y1]) => x1 === x && y1 === y);
      if (hasCorner) {
        copy[y][x] = 1;
      }
    }
  }

  // drawPlane(copy, "corners");

  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];

    const isChangeX = y1 === y2;
    if (isChangeX) {
      for (let x = Math.min(x1, x2); x < Math.max(x1, x2); x++) {
        copy[y1][x] = 1;
      }
    } else {
      for (let y = Math.min(y1, y2); y < Math.max(y1, y2); y++) {
        copy[y][x1] = 1;
      }
    }
  }

  // drawPlane(copy, "lines");

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const el = copy[y][x];
      if (el) {
        continue;
      } else {
        const row = copy[y];
        const hasBorderOnLeft = row.some((el, index) => !!el && index < x);
        const hasBorderOnRighgt = row.some((el, index) => !!el && index > x);
        const isInBetweenOnX = hasBorderOnLeft && hasBorderOnRighgt;
        if (isInBetweenOnX) {
          copy[y][x] = 1;
        }
      }
    }
  }

  // drawPlane(copy, "final");

  return copy;
};

const drawPlane = (plane: Plane, name: string) => {
  const string = plane
    .map((row) => row.map((el) => (el === 1 ? "#" : ".")).join(""))
    .join("\n");
  const data = new Uint8Array(Buffer.from(string));
  writeFile(`${name}.txt`, data, (err) => {
    if (err) throw err;
    console.log("The file has been saved!");
  });
};

const solve = (data: string) => {
  const rows = data
    .split("\n")
    .map((row) => row.split(",").map(Number)) as Point[];

  const { compressedPoints, originalToNewMapX, originalToNewMapY } =
    compressPoints(rows);

  const newPlane = generatePlane(compressedPoints);
  const filledPlane = fillPlane(newPlane, compressedPoints);

  const sizeMap: Record<number, [Point, Point]> = {};

  for (let i = 0; i < rows.length; i++) {
    for (let j = i + 1; j < rows.length; j++) {
      const [x1, y1] = rows[i];
      const [x2, y2] = rows[j];
      const size = getSize(x1, x2, y1, y2);
      sizeMap[size] = [rows[i], rows[j]];
    }
  }

  const biggestSizes: number[] = Object.keys(sizeMap)
    .sort((a, b) => Number(b) - Number(a))
    .map(Number);

  for (const size of biggestSizes) {
    const [pointA, pointB] = sizeMap[size];
    const [originalX1, originalY1] = pointA;
    const [originalX2, originalY2] = pointB;

    const x1 = originalToNewMapX[originalX1];
    const x2 = originalToNewMapX[originalX2];
    const y1 = originalToNewMapY[originalY1];
    const y2 = originalToNewMapY[originalY2];

    if (x1 === x2 || y2 === y1) {
      return size;
    } else {
      const lowX = Math.min(x1, x2);
      const lowY = Math.min(y1, y2);
      const highX = Math.max(x1, x2);
      const highY = Math.max(y1, y2);

      let abort = false;
      for (let x = lowX; x <= highX; x++) {
        if (abort) {
          break;
        }
        for (let y = lowY; y <= highY; y++) {
          if (!filledPlane[y][x]) {
            abort = true;
            break;
          }
        }
      }

      if (abort) {
        continue;
      }

      return Number(size);
    }
  }

  return 0;
};

const wrongs = [4650823975, 4650952673, 15254584];

// 4650823975 - too high
// 4650952673 -- too high
// 15254584 - too low

doTask(9, solve, "\n\n", wrongs);

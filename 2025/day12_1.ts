import { doTask } from "./doTask";

type Shape = number[][];
type Region = number[][];

const SHAPE_EDGE = 3;

const buildRegion = (width: number, height: number): number[][] => {
  return Array(height)
    .fill(0)
    .map((e) => Array(width).fill(0));
};

const insertShapeIntoRegion = ({
  region,
  shape,
  x: xInsert,
  y: yInsert,
}: {
  region: Region;
  shape: Shape;
  x: number;
  y: number;
}) => {
  const shapeWidth = shape[0].length;
  const shapeHeight = shape.length;
  const regionHeight = region.length;
  const regionWidth = region[0].length;
  const regionCopy = structuredClone(region);

  if (
    yInsert + shapeHeight > regionHeight ||
    xInsert + shapeWidth > regionWidth
  ) {
    return null;
  }
  for (let y = yInsert; y < yInsert + shapeHeight; y++) {
    for (let x = xInsert; x < xInsert + shapeWidth; x++) {
      const val = shape[y][x];
      const elOnRegion = region[y][x];
      if (elOnRegion === 1) {
        return null;
      }
      regionCopy[y][x] = val;
    }
  }
  return regionCopy;
};

const testRegion = buildRegion(3, 3);

const testShape = [
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];

const inserted = insertShapeIntoRegion({
  region: testRegion,
  shape: testShape,
  x: 0,
  y: 0,
});

const solve = (data: string) => {
  const [regions, ...allShapes] = data.split("\n\n").reverse();

  const shapesSizes: Record<number, number> = {};

  const shapes = allShapes.reduce((acc, cur) => {
    const rows = cur.split("\n");
    const id = Number(rows[0][0]);

    shapesSizes[id] = 0;

    const actShape = rows.slice(1).map((el: string) =>
      el.split("").map((e) => {
        if (e === "#") {
          shapesSizes[id]++;
          return 1;
        }
        return 0;
      })
    );
    return {
      ...acc,
      [id]: actShape,
    };
  }, {});

  const doesFitInRegion = (
    width: number,
    height: number,
    shapeList: number[]
  ) => {
    const regionSize = width * height;
    const combinedShapeSize = shapeList.reduce((acc, shapeCount, shapeId) => {
      const size = shapesSizes[shapeId];
      const allTogether = shapeCount * size;
      return (acc += allTogether);
    }, 0);
    const shapeCount = shapeList.reduce((acc, cur) => acc + cur, 0);
    const wholeRows = Math.floor(height / SHAPE_EDGE);
    const slotsInRow = Math.floor(width / SHAPE_EDGE);
    const slots = wholeRows * slotsInRow;
    const hasPlaceForAll = shapeCount <= slots;
    if (hasPlaceForAll) {
      return true;
    }
    if (combinedShapeSize > regionSize) {
      return false;
    }
  };

  return regions.split("\n").reduce((acc, region) => {
    const [sizes, presentListAll] = region.split(": ");
    const [width, length] = sizes.split("x").map(Number);
    const presentList = presentListAll.split(" ").map(Number);
    if (doesFitInRegion(width, length, presentList)) {
      return acc + 1;
    }
    return acc;
  }, 0);
};

const wrongs = [];

doTask(12, solve, "\n\n\n", wrongs);

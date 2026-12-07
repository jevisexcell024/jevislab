/** Grid cells [column, row] for the hero block composition, shared by the 2D and 3D versions. */
export type Cell = [number, number]

export const greyCells: Cell[] = [
  [0, 3], [1, 3], [2, 3], [3, 3], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [5, 3], [6, 3],
  [6, 4], [6, 5], [5, 5], [5, 6], [6, 6], [2, 4], [3, 4], [9, 2], [8, 1], [9, 1], [7, 1],
]

export const limeCells: Cell[] = [
  [2, 0], [3, 0], [3, 1], [4, 1], [5, 1], [5, 0], [6, 0],
  [4, 4], [4, 5], [5, 4],
]

export const lilacCells: Cell[] = [[8, 3], [8, 2], [9, 3], [7, 4], [8, 4], [7, 5], [7, 6]]

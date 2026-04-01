import { enumerate3D, adjacentOffsets, orthogonalOffsets } from "./helpers.svelte";


export abstract class Cell {
  abstract readonly cellType: CellType;
}

class EmptyCell extends Cell {
  readonly cellType = CellType.Empty;
}
class Heater extends Cell {
  static readonly baseValue = 1 as const;
  static readonly adjecencyMultiplier = 1.1 as const;
  readonly cellType = CellType.Heater;
  totalMultiplier: number = 1;
  value: number;
  cooling: number = 0;

  constructor() {
    super();
    this.value = Heater.baseValue;
  }
}
class Cooler extends Cell {
  static readonly baseValue = 10 as const;
  readonly cellType = CellType.Cooler;
  totalMultiplier: number = 1;
  value: number;

  constructor() {
    super();
    this.value = Cooler.baseValue;
  }
}
class HeatMultiplier extends Cell {
  static readonly multiplier = 1.25 as const;
  readonly cellType = CellType.HeatMultiplier;

  constructor() {
    super();
  }
}
class ColdMultiplier extends Cell {
  static readonly multiplier = 1.25 as const;
  readonly cellType = CellType.ColdMultiplier;

  constructor() {
    super();
  }
}

export enum CellType {
  Heater = "+",
  Cooler = "-",
  HeatMultiplier = "*+",
  ColdMultiplier = "*-",
  Empty = "."
}

export function relevantDataFromCell(cell: Cell): {} {
  if (cell instanceof EmptyCell) return {};
  else if (cell instanceof Heater) return { "value": cell.value, "totalMultiplier": cell.totalMultiplier, "cooling": cell.cooling };
  else if (cell instanceof HeatMultiplier) return {};
  else if (cell instanceof Cooler) return { "value": cell.value, "totalMultiplier": cell.totalMultiplier };
  else if (cell instanceof ColdMultiplier) return {};
  else return {};

}

export class Reactor {
  _grid: Cell[][][] = $state([])
  power: number = $derived.by(() => {
    this._grid; //needed to make derived trigger on _grid changes
    return this.calculatePower();
  })

  constructor(x: number, y: number, z: number) {
    this._grid = Array.from({ length: x }, () => Array.from({ length: y }, () => Array.from({ length: z }, () => new EmptyCell())));
  }

  public get grid(): Cell[][][] {
    return this._grid;
  }

  public getCell(x: number, y: number, z: number): Cell | null {
    if (x < 0 || x >= this._grid.length ||
      y < 0 || y >= this._grid[x].length ||
      z < 0 || z >= this._grid[x][y].length) {
      return null;
    }
    else {
      return this._grid[x][y][z];
    }

  }

  public setCell(x: number, y: number, z: number, type: CellType) {
    let v: Cell;
    switch (type) {
      case CellType.Heater: v = new Heater(); break;
      case CellType.Cooler: v = new Cooler(); break;
      case CellType.HeatMultiplier: v = new HeatMultiplier(); break;
      case CellType.ColdMultiplier: v = new ColdMultiplier(); break;
      case CellType.Empty: v = new EmptyCell(); break;
    }
    this._grid[x][y][z] = v;
    this.updateGridValues();
  }

  private calculatePower(): number {
    let power = 1; // 1 power minimum
    for (const [x, y, z, cell] of enumerate3D(this._grid)) {
      if (cell instanceof Heater) {
        cell.cooling = 0;
        for (const [dx, dy, dz] of orthogonalOffsets()) {
          let target = this.getCell(x + dx, y + dy, z + dz);
          if (target === null) {
            cell.cooling += Cooler.baseValue / 2;
            continue;
          }
          else if (target instanceof Cooler) {
            cell.cooling += target.value;
          }
        }
        power += Math.min(cell.value, cell.cooling);
      }
    }
    return power;
  }

  private updateGridValues() {
    for (const [x, y, z, cell] of enumerate3D(this._grid)) {
      if (cell instanceof Cooler) {

        // boost each cooler for every cold multipler adjacent
        cell.totalMultiplier = 1;
        for (const [dx, dy, dz] of adjacentOffsets()) {
          let target = this.getCell(x + dx, y + dy, z + dz);
          if (target === null) {
            continue;
          }
          else if (target instanceof ColdMultiplier) {
            cell.totalMultiplier *= ColdMultiplier.multiplier;
          }
        }
        cell.value = Cooler.baseValue * cell.totalMultiplier;

      }

      else if (cell instanceof Heater) {

        // boost each heater for every heat multipler adjacent
        cell.totalMultiplier = 1;
        for (const [dx, dy, dz] of adjacentOffsets()) {
          let target = this.getCell(x + dx, y + dy, z + dz);
          if (target === null) {
            continue;
          }
          else if (target instanceof HeatMultiplier) {
            cell.totalMultiplier *= HeatMultiplier.multiplier
          }
        }

        // boost each heater for every heater orthogonally adjacent
        for (const [dx, dy, dz] of orthogonalOffsets()) {
          let target = this.getCell(x + dx, y + dy, z + dz);
          if (target === null) {
            continue;
          }
          if (target instanceof Heater) {
            cell.totalMultiplier *= Heater.adjecencyMultiplier;
          }
        }

        cell.value = Heater.baseValue * cell.totalMultiplier;

      }
    }
  }
}


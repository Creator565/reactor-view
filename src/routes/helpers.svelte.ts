export function* enumerate3D<T>(arr: T[][][]) {
  for (let x = 0; x < arr.length; x++)
    for (let y = 0; y < arr[x].length; y++)
      for (let z = 0; z < arr[x][y].length; z++)
        yield [x, y, z, arr[x][y][z]] as const;
}

export function* adjacentOffsets() {
  for (let dx of [-1, 0, 1]) {
    for (let dy of [-1, 0, 1]) {
      for (let dz of [-1, 0, 1]) {
        yield [dx, dy, dz] as const;
      }
    }
  }
}

export function* orthogonalOffsets() {
  for (let d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      let off = [0, 0, 0]
      off[i] = d;
      yield off;
    }
  }

}

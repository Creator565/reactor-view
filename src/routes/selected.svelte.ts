export class Selected {
  selected: boolean = $state(false);
  selectedPlane: 'x' | 'y' | 'z' = $state('x');
  selectedIndex: number = $state(0);

  selectPlane(plane: 'x' | 'y' | 'z', index: number) {
    this.selected = true;
    this.selectedPlane = plane;
    this.selectedIndex = index;
  }

  deselect() {
    this.selected = false;
  }
}

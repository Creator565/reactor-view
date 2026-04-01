<script lang="ts">
	import { Reactor, CellType } from './model.svelte';
	import { untrack } from 'svelte';
	import Grid from './grid.svelte';

	let reactor = new Reactor(3, 3, 3);

	$effect(() => {
		untrack(() => {
			for (let x = 0; x < 3; x++) {
				for (let y = 0; y < 3; y++) {
					for (let z = 0; z < 3; z++) {
						if (
							(x === 0 && z === 0) ||
							(x === 2 && z === 0) ||
							(x === 0 && z === 2) ||
							(x === 2 && z === 2)
						) {
							reactor.setCell(x, y, z, CellType.Heater);
						} else {
							reactor.setCell(x, y, z, CellType.HeatMultiplier);
						}
					}
				}
			}
		});
	});
</script>

<main>
	<h1>Total power: {reactor.power.toFixed(2)}</h1>
	<div class="canvas">
		<Grid {reactor} />
	</div>
</main>

<style>
	.canvas {
		height: 50vh;
		width: 50vh;
		position: absolute;
		transform: translate(-50%, -50%);
		top: 45%;
		left: 50%;
	}
</style>

<script lang="ts">
	import { T } from '@threlte/core';
	import { Gizmo, OrbitControls, type IntersectionEvent } from '@threlte/extras';
	import { interactivity } from '@threlte/extras';
	import { Reactor } from './model.svelte';
	import { Selected } from './selected.svelte';
	import { CellType } from './model.svelte';
	import Cell from './cell.svelte';

	let {
		reactor,
		selected,
		onclickvisible
	}: {
		reactor: Reactor;
		selected: Selected;
		onclickvisible?: (e: IntersectionEvent<MouseEvent>, coords: [number, number, number]) => void;
	} = $props();

	let scale = $derived(
		11 / Math.min(reactor.grid.length, reactor.grid[0].length, reactor.grid[1].length)
	);
	let center = $derived([
		((reactor.grid.length - 1) / 2) * scale,
		((reactor.grid[0].length - 1) / 2) * scale,
		((reactor.grid[0][0].length - 1) / 2) * scale
	]);

	let autoRotate = $state(true);

	interactivity();
</script>

<T.PerspectiveCamera
	makeDefault
	position={[26, 16, center[2] + 11]}
	oncreate={(ref) => {
		ref.lookAt(center[0], center[1], center[2]);
	}}
>
	<OrbitControls
		enableDamping
		target.x={center[0]}
		target.y={center[1]}
		target.z={center[2]}
		{autoRotate}
		onstart={() => {
			autoRotate = false;
		}}
	>
		<Gizmo
			placement="top-right"
			size={70}
			onstart={() => {
				autoRotate = false;
			}}
		/>
	</OrbitControls>
</T.PerspectiveCamera>

{#each reactor.grid, x}
	{#each reactor.grid[x], y}
		{#each reactor.grid[x][y], z}
			{#if !selected.selected || (selected.selectedPlane === 'x' && x === selected.selectedIndex) || (selected.selectedPlane === 'y' && y === selected.selectedIndex) || (selected.selectedPlane === 'z' && z === selected.selectedIndex)}
				<Cell
					cell={reactor.grid[x][y][z].cellType}
					position={[x * scale, y * scale, z * scale]}
					{scale}
					onclick={(e) => {
						if (onclickvisible) {
							onclickvisible(e, [x, y, z]);
						}
					}}
				/>
			{:else}
				<Cell
					cell={reactor.grid[x][y][z].cellType}
					position={[x * scale, y * scale, z * scale]}
					{scale}
					opacity={0.07}
				/>
			{/if}
		{/each}
	{/each}
{/each}

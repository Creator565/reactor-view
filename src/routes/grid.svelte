<script lang="ts">
	import { T } from '@threlte/core';
	import { Gizmo, OrbitControls } from '@threlte/extras';
	import { interactivity } from '@threlte/extras';
	import { Spring } from 'svelte/motion';
	import { Reactor } from './model.svelte';
	import Cell from './cell.svelte';

	let {
		reactor
	}: {
		reactor: Reactor;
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
	const opacity = new Spring(1);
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

{#each reactor.grid as plane, x}
	{#each plane as row, y}
		{#each row as cell, z}
			<Cell position={[x * scale, y * scale, z * scale]} {scale} cell={cell.cellType} />
		{/each}
	{/each}
{/each}

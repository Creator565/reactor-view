<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges, useTexture, type IntersectionEvent } from '@threlte/extras';
	import { CellType } from './model.svelte';

	let {
		cell,
		position,
		scale,
		onclick,
		opacity = 1
	}: {
		cell: CellType;
		position: [number, number, number];
		scale: number;
		onclick?: (e: IntersectionEvent<MouseEvent>) => void;
		opacity?: number;
	} = $props();
</script>

{#await useTexture( { heaterTexture: 'assets/heater.png', coolerTexture: 'assets/cooler.png', heatMultiplierTexture: 'assets/heatmultiplier.png', coldMultiplierTexture: 'assets/coldmultiplier.png', emptyTexture: 'assets/empty.png' } ) then { heaterTexture, coolerTexture, heatMultiplierTexture, coldMultiplierTexture, emptyTexture }}
	<T.Mesh {position} {scale} {onclick}>
		<T.BoxGeometry />
		{#if cell === CellType.Heater}
			<T.MeshBasicMaterial map={heaterTexture} transparent={true} {opacity} />
		{:else if cell === CellType.Cooler}
			<T.MeshBasicMaterial map={coolerTexture} transparent={true} {opacity} />
		{:else if cell === CellType.HeatMultiplier}
			<T.MeshBasicMaterial map={heatMultiplierTexture} transparent={true} {opacity} />
		{:else if cell === CellType.ColdMultiplier}
			<T.MeshBasicMaterial map={coldMultiplierTexture} transparent={true} {opacity} />
		{:else}
			<T.MeshBasicMaterial map={emptyTexture} transparent={true} {opacity} />
		{/if}
		<Edges color="black" />
	</T.Mesh>
{/await}

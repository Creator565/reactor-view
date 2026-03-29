<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges, useTexture } from '@threlte/extras';
	import { CellType } from './model.svelte';

	let {
		cell,
		position,
		scale
	}: {
		cell: CellType;
		position: [number, number, number];
		scale: number;
	} = $props();
</script>

{#await useTexture( { heaterTexture: 'assets/heater.png', coolerTexture: 'assets/cooler.png', heatMultiplierTexture: 'assets/heatmultiplier.png', coldMultiplierTexture: 'assets/coldmultiplier.png', emptyTexture: 'assets/empty.png' } ) then { heaterTexture, coolerTexture, heatMultiplierTexture, coldMultiplierTexture, emptyTexture }}
	<T.Mesh {position} {scale}>
		<T.Mesh>
			<T.BoxGeometry />
			{#if cell === CellType.Heater}
				<T.MeshBasicMaterial map={heaterTexture} />
			{:else if cell === CellType.Cooler}
				<T.MeshBasicMaterial map={coolerTexture} />
			{:else if cell === CellType.HeatMultiplier}
				<T.MeshBasicMaterial map={heatMultiplierTexture} />
			{:else if cell === CellType.ColdMultiplier}
				<T.MeshBasicMaterial map={coldMultiplierTexture} />
			{:else}
				<T.MeshBasicMaterial map={emptyTexture} />
			{/if}
			<Edges color="black" />
		</T.Mesh>
	</T.Mesh>
{/await}

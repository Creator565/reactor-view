<script lang="ts">
	import { CellType, Reactor, relevantDataFromCell } from './model.svelte';
	import { Selected } from './selected.svelte';
	import { Canvas } from '@threlte/core';
	import Scene from './scene.svelte';
	import { Spring } from 'svelte/motion';
	import Cell from './cell.svelte';

	let {
		reactor
	}: {
		reactor: Reactor;
	} = $props();

	let selected = new Selected();

	let popup: boolean = $state(false);
	let popupX: number = $state(0);
	let popupY: number = $state(0);
	let popupCell: Cell | null = $state(null);

	let brushSelectionPosition = new Spring(0);
	let selectedBrush: CellType = $state(CellType.Empty);

	let brushMode = $state(false);
</script>

{#snippet brushBtn(src: string, zIndex: number, order: number, brush: CellType)}
	<button
		type="button"
		onclick={() => {
			if (brushSelectionPosition.current !== 0) {
				brushSelectionPosition.target = 0;
				selectedBrush = brush;
			}
			brushMode = true;
		}}
		ondblclick={() => {
			brushSelectionPosition.target = 1;
		}}
		class="button base"
		style:z-index={zIndex}
		style:left="{10 + brushSelectionPosition.current * 60 * order}px"
	>
		<img {src} />
	</button>
{/snippet}

{@render brushBtn(
	'assets/empty.png',
	selectedBrush === CellType.Empty ? 100 : 1,
	1,
	CellType.Empty
)}
{@render brushBtn(
	'assets/heater.png',
	selectedBrush === CellType.Heater ? 100 : 2,
	2,
	CellType.Heater
)}
{@render brushBtn(
	'assets/heatmultiplier.png',
	selectedBrush === CellType.HeatMultiplier ? 100 : 3,
	3,
	CellType.HeatMultiplier
)}
{@render brushBtn(
	'assets/cooler.png',
	selectedBrush === CellType.Cooler ? 100 : 4,
	4,
	CellType.Cooler
)}
{@render brushBtn(
	'assets/coldmultiplier.png',
	selectedBrush === CellType.ColdMultiplier ? 100 : 5,
	5,
	CellType.ColdMultiplier
)}

<button
	type="button"
	onclick={() => {
		if (selected.selected && selected.selectedPlane === 'x') {
			selected.selectedIndex = (selected.selectedIndex + 1) % reactor.grid.length;
		} else {
			selected.selectPlane('x', 0);
		}
		brushMode = false;
	}}
	class="button x"
	aria-label="X"
	>X
</button>
<button
	type="button"
	onclick={() => {
		if (selected.selected && selected.selectedPlane === 'y') {
			selected.selectedIndex = (selected.selectedIndex + 1) % reactor.grid[0].length;
		} else {
			selected.selectPlane('y', 0);
		}
		brushMode = false;
	}}
	class="button y"
	aria-label="Y"
	>Y
</button>
<button
	type="button"
	onclick={() => {
		if (selected.selected && selected.selectedPlane === 'z') {
			selected.selectedIndex = (selected.selectedIndex + 1) % reactor.grid[0][0].length;
		} else {
			selected.selectPlane('z', 0);
		}
		brushMode = false;
	}}
	class="button z"
	aria-label="Z"
	>Z
</button>

{#if selected.selected}
	<button
		type="button"
		onclick={() => {
			selected.deselect();
		}}
		class="button reset"
		aria-label="reset">R</button
	>
{/if}

{#if popup}
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="popup"
		style="left: {popupX}px; top: {popupY}px"
		onclick={() => (popup = false)}
		role="textbox"
	>
		{#each Object.entries(relevantDataFromCell(popupCell as Cell)) as [key, value]}
			<div style:display="flex" style:flex-direction="column" style:width="1fr">
				<div style:font-size="large" style:text-align="center" style:font-weight="bold">{key}</div>
				<div style:font-size="medium" style:font-style="italic">{(value as number).toFixed(2)}</div>
			</div>
		{/each}
	</div>
{/if}

<Canvas>
	<Scene
		{reactor}
		{selected}
		onclickvisible={(e, coords) => {
			if (selected.selected && !brushMode) {
				popup = true;
				popupX = e.nativeEvent.layerX;
				popupY = e.nativeEvent.layerY;
				popupCell = reactor.getCell(coords[0], coords[1], coords[2]) as Cell;
			} else if (brushMode) {
				reactor.setCell(coords[0], coords[1], coords[2], selectedBrush);
			}
			e.stopPropagation();
		}}
	/>
</Canvas>

<style>
	.button {
		position: absolute;
		left: 10px;
		display: inline-block;
		border-radius: 50%;
		height: 50px;
		width: 50px;
		z-index: 1;
	}

	.x {
		top: 70px;
		border-color: red;
		color: red;
	}
	.y {
		top: 140px;
		border-color: green;
		color: green;
	}
	.z {
		top: 210px;
		border-color: blue;
		color: blue;
	}

	.base {
		top: 10px;
		border-color: gray;
		color: gray;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.base img {
		width: 100%h;
		height: 100%;
	}

	.reset {
		top: 280px;
		border-color: gray;
		color: gray;
	}

	.popup {
		position: fixed;
		width: 300px;
		height: 120px;
		z-index: 2;
		background-color: gray;
		opacity: 98%;
		border-radius: 10px;
		display: block;
		padding: 10px;
		display: flex;
		flex-direction: row;
	}

	.popup > * {
		flex: 1;
	}
</style>

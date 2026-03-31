<script lang="ts">
	import { Reactor } from './model.svelte';
	import { Selected } from './selected.svelte';
	import { Canvas } from '@threlte/core';
	import Scene from './scene.svelte';

	let {
		reactor
	}: {
		reactor: Reactor;
	} = $props();

	let selected = new Selected();

	let popup: boolean = $state(false);
	let popupX: number = $state(0);
	let popupY: number = $state(0);
</script>

<button
	type="button"
	onclick={() => {
		selected.deselect();
	}}
	class="button base"
	aria-label="Base"
>
	Base
</button>

<button
	type="button"
	onclick={() => {
		if (selected.selected && selected.selectedPlane === 'x') {
			selected.selectedIndex = (selected.selectedIndex + 1) % reactor.grid.length;
		} else {
			selected.selectPlane('x', 0);
		}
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
	}}
	class="button z"
	aria-label="Z"
	>Z
</button>

{#if popup}
	<div
		class="popup"
		style="left: {popupX}px; top: {popupY}px"
		onclick={() => (popup = false)}
		role="textbox"
	>
		Hallo
	</div>
{/if}

<Canvas>
	<Scene
		{reactor}
		{selected}
		onclickvisible={(e) => {
			if (selected.selected) {
				popup = true;
				popupX = e.nativeEvent.layerX;
				popupY = e.nativeEvent.layerY;
				e.stopPropagation();
			}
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
	}
</style>

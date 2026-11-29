<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<h1 class="my-5 border-l-4 border-primary pl-5 text-xl">
	{#if children}
		{@render children()}
	{/if}
</h1>

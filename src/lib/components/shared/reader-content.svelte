<script lang="ts">
	import LazyImage from './images/lazy-image.svelte';

	type ReaderContentPropsType = Array<{
		id: string;
		img: string;
		fallback?: string;
	}>;

	const { data }: { data: ReaderContentPropsType } = $props();
</script>

<div class="flex flex-col items-center justify-center">
	{#each data as e (e.id)}
		<LazyImage src={e.img} alt={e.id} fallback={e.fallback} className="w-full md:w-1/2" />
	{/each}
</div>

<script lang="ts">
	import ImgSkeleton from './images/img-skeleton.svelte';
	import Skeleton from './skeleton.svelte';

	const data = [...Array(5).keys()];
</script>

<div class="px-2 py-8 md:px-20">
	<Skeleton class="mb-1 h-8 w-1/2" />
	<div class="my-2 h-1 bg-primary"></div>
	{#each data as e (e)}
		<ImgSkeleton />
	{/each}
	<Skeleton class="mb-1 h-10 w-full" />
</div>

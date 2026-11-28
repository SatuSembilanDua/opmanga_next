<script lang="ts">
	import Skeleton from '#lib/components/shared/skeleton.svelte';

	const data = [...Array(20).keys()];
</script>

<div class="my-4 border-y-2 border-primary">
	{#each data as e (e)}
		<div
			class="flex cursor-pointer items-center justify-start gap-2 border-b py-2 last:border-none"
		>
			<Skeleton class="size-10" />
			<div>
				<Skeleton class="mb-1 h-5 w-96" />
				<Skeleton class="h-3 w-80" />
			</div>
		</div>
	{/each}
</div>
<div class="mt-4 flex justify-center">
	<Skeleton class="mb-1 h-8 w-96 rounded" />
</div>

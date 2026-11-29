<script lang="ts">
	import Skeleton from './skeleton.svelte';

	const data = [...Array(15).keys()];
</script>

{#each data as e (e)}
	<div class="group">
		<Skeleton class="h-[40vw] w-full rounded-xl md:h-[20vw]" />
	</div>
{/each}

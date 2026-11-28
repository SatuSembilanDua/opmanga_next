<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import Pagination from '#lib/components/shared/pagination.svelte';
	import Search from '#lib/components/shared/search.svelte';
	import ChapterList from '#lib/components/ui/op/chapter-list.svelte';
	import SkeletonList from '#lib/components/ui/op/skeleton-list.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="px-4 py-8 md:px-20">
	<h1 class="mb-4 border-b-2 border-primary pb-1 text-2xl">LIST MANGA ONE PIECE</h1>
	{#await data.streamed.komikPromise}
		<SkeletonList />
	{:then { data, totalPage }}
		<Search />
		{#if data === null && totalPage === 0}
			<ErrorPage />
		{:else}
			<div class="my-4 border-y-2 border-primary">
				<ChapterList {data} />
			</div>
			<div class="mt-4 flex justify-center">
				<Pagination totalPages={totalPage} />
			</div>
		{/if}
	{/await}
</div>

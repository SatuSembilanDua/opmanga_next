<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import KomikCard from '#lib/components/shared/komik-card.svelte';
	import PageTitle from '#lib/components/shared/page-title.svelte';
	import Pagination from '#lib/components/shared/pagination.svelte';
	import Search from '#lib/components/shared/search.svelte';
	import SkeletonKimok from '#lib/components/shared/skeleton-kimok.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div
	class="my-4 flex flex-col items-start justify-start md:mb-0 md:flex-row md:items-center md:justify-between"
>
	<PageTitle>List Manga</PageTitle>
	<div class="w-full md:w-auto">
		<Search />
	</div>
</div>

{#await data.streamed.komikPromise}
	<SkeletonKimok />
{:then dataStreamed}
	{#if !dataStreamed}
		<ErrorPage />
	{:else}
		{@const { data, totalPage } = dataStreamed}
		<div class="grid grid-cols-2 gap-4 pb-10 md:grid-cols-5 md:gap-6">
			<KomikCard items={data} link="manga/view/" />
		</div>
		<div class="mt-4 mb-20 flex justify-center">
			{#if totalPage > 1}
				<Pagination totalPages={totalPage} />
			{/if}
		</div>
	{/if}
{/await}

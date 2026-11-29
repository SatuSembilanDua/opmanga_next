<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import PageTitle from '#lib/components/shared/page-title.svelte';
	import Pagination from '#lib/components/shared/pagination.svelte';
	import Search from '#lib/components/shared/search.svelte';
	import IssuePage from '#lib/components/ui/kimok/issue-page.svelte';
	import SkeletonIssue from '#lib/components/ui/kimok/skeleton-issue.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

{#await data.streamed.komikPromise}
	<SkeletonIssue />
{:then datastreamed}
	{#if !datastreamed}
		<ErrorPage />
	{:else}
		{@const { komik, totalPage, issue } = datastreamed}
		<div
			class="my-4 flex flex-col items-start justify-start md:mb-0 md:flex-row md:items-center md:justify-between"
		>
			<PageTitle>{data.title}</PageTitle>
			<div>
				<Search />
			</div>
		</div>
		<IssuePage {komik} data={issue} />
		<div class="mt-4 mb-20 flex justify-center">
			{#if totalPage > 1}
				<Pagination totalPages={totalPage} />
			{/if}
		</div>
	{/if}
{/await}

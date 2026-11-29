<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import PageTitle from '#lib/components/shared/page-title.svelte';
	import ReaderContent from '#lib/components/shared/reader-content.svelte';
	import ReaderNav from '#lib/components/shared/reader-nav.svelte';
	import ReaderSkeleton from '#lib/components/shared/reader-skeleton.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

{#await data.streamed.komikPromise}
	<ReaderSkeleton />
{:then datastreamed}
	{#if !datastreamed}
		<ErrorPage />
	{:else}
		{@const { Issue, pages } = datastreamed}
		<div class="px-2 py-8 md:px-20">
			<PageTitle>{Issue.title}</PageTitle>
			<ReaderContent data={pages} />
			<ReaderNav data={Issue.nav} list={`/kimok/${data.slug}`} />
		</div>
	{/if}
{/await}

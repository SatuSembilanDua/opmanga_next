<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import ReaderContent from '#lib/components/shared/reader-content.svelte';
	import ReaderNav from '#lib/components/shared/reader-nav.svelte';
	import ReaderSkeleton from '#lib/components/shared/reader-skeleton.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

{#await data.streamed.komikPromise}
	<ReaderSkeleton />
{:then data}
	{#if data}
		<div class="px-2 py-8 md:px-20">
			<h1 class="mb-4 border-b-2 border-primary pb-1 text-2xl">{data.title}</h1>
			<ReaderContent data={data.pages} />
			<ReaderNav data={data.nav} list="/" />
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={data.link} class="mt-8" title="original" target="_blank" rel="noopener noreferrer">
				Original
			</a>
		</div>
	{:else}
		<ErrorPage />
	{/if}
{/await}

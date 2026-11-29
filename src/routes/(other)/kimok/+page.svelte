<script lang="ts">
	import ErrorPage from '#lib/components/shared/error-page.svelte';
	import KomikCard from '#lib/components/shared/komik-card.svelte';
	import PageTitle from '#lib/components/shared/page-title.svelte';
	import SkeletonKimok from '#lib/components/shared/skeleton-kimok.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageTitle>List Komik</PageTitle>
{#await data.streamed.komikPromise}
	<SkeletonKimok />
{:then data}
	{#if !data}
		<ErrorPage />
	{:else}
		<div class="grid grid-cols-2 gap-4 pb-10 md:grid-cols-5 md:gap-6">
			<KomikCard items={data} link="kimok/" />
		</div>
	{/if}
{/await}

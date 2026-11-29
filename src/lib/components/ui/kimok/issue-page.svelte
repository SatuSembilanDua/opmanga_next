<script lang="ts">
	import KomikCard from '#lib/components/shared/komik-card.svelte';
	import type { IssueType, KomikType } from '#lib/server/komik_model.ts';
	import { formatDateToLocal } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { HashIcon } from '@lucide/svelte';

	const { komik, data }: { komik: KomikType; data: Array<IssueType> } = $props();
	const theList = ['K0001', 'K0017', 'K0018', 'K0019'];
</script>

{#if theList.includes(komik.id)}
	{@const link = `kimok/${komik.slug}/view/`}
	<div class="grid grid-cols-3 gap-4 md:grid-cols-6 md:gap-6">
		<KomikCard items={data} {link} />
	</div>
{:else}
	<div class="border-dialect my-4 border-y-2">
		{#each data as e (e.id)}
			<a
				href={resolve(`/kimok/${komik.slug}/view/${e.id}` as '')}
				class="linking block border-b last:border-none"
			>
				<div
					class="flex items-center justify-start gap-2 py-1 hover:bg-muted focus:bg-muted active:bg-muted"
				>
					<HashIcon size={32} class="text-muted-foreground" />
					<div>
						<h2 class="text-base font-medium text-foreground">{e.title}</h2>
						<p class="text-sm text-muted-foreground">{formatDateToLocal(e.date)}</p>
					</div>
				</div>
			</a>
		{/each}
	</div>
{/if}

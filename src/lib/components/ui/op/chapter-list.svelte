<script lang="ts">
	import type { ChapterType } from '#lib/server/chapter_model.ts';
	import { formatDateToLocal } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { HashIcon } from '@lucide/svelte';

	type PropsType = ChapterType[] | null;
	let { data }: { data: PropsType } = $props();
</script>

{#each data as e (e.id)}
	<a href={resolve(`/view/${e.id}` as '')} class="linking block border-b last:border-none">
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

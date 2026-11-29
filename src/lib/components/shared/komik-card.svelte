<script lang="ts">
	import { formatDateToLocal } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { BookOpenTextIcon, NotebookTextIcon } from '@lucide/svelte';

	type dataType = {
		date: string;
		id: string;
		title: string;
		slug?: string;
		poster?: string;
		thumb?: string;
		Group?: {
			name: string;
		} | null;
	};
	type propsType = {
		items: dataType[] | null;
		link: string;
	};

	const { items, link }: propsType = $props();
</script>

{#snippet DataGroupName(data: dataType)}
	{#if data.Group?.name}
		{data.Group.name}
	{:else if data.Group?.name != 'Other'}
		{data.Group?.name}
	{:else}
		<div class="absolute top-0 left-0 bg-primary px-2 py-1 text-xs text-white">
			{data.Group.name}
		</div>
	{/if}
{/snippet}

{#if items !== null}
	{#each items as data (data.id)}
		{@const imgsrc = data.poster ? data.poster : data.thumb ? data.thumb : ''}
		{@const linkhref = data.slug ? data.slug : data.id}
		<div class="linking group">
			<div class="relative h-[40vw] overflow-hidden rounded md:h-[20vw]">
				<a href={resolve(`${link}${linkhref}` as '')}>
					<img
						src={imgsrc}
						alt={data.id}
						placeholder="blur"
						loading="lazy"
						class="h-full w-full object-cover transition-all duration-200 ease-in-out group-hover:scale-125 group-hover:blur-sm"
					/>
					<div
						class="absolute top-0 left-0 hidden h-full w-full items-center justify-center bg-black/50 text-white transition-all duration-1000 ease-in-out group-hover:flex"
					>
						<BookOpenTextIcon size={56} />
					</div>
					{@render DataGroupName(data)}
				</a>
			</div>
			<div
				class="mt-1 flex items-center justify-start overflow-hidden text-ellipsis whitespace-nowrap text-primary"
			>
				{#if data.Group === null || data.Group === undefined}
					<div class="mr-1">
						<NotebookTextIcon size={20} />
					</div>
				{/if}
				<div>
					<a href={resolve(`${link}${linkhref}` as '')} aria-label={data.title}>
						<p class="text-md text-foreground md:text-lg">{data.title}</p>
						{#if data.Group}
							<span class="text-muted-foreground">{formatDateToLocal(data.date)}</span>
						{/if}
					</a>
				</div>
			</div>
		</div>
	{/each}
{/if}

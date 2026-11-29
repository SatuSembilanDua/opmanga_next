<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve */
	import { page } from '$app/state';
	import type { NavChapterType } from '#lib/server/chapter_model.ts';
	import { cn } from '#lib/utils.ts';
	import { resolve } from '$app/paths';
	import { ChevronsLeftIcon, ChevronsRightIcon, ListIcon } from '@lucide/svelte';

	const { data, list }: { data: NavChapterType; list: string } = $props();
	function svUrl(path: string): string {
		try {
			const origin = page.url.origin;
			let pathname = page.url.pathname.split('/').slice(0, -1).join('/');
			if (!path.startsWith('/') && !pathname.endsWith('/')) {
				pathname += '/';
			}
			const baseUrl = new URL(pathname, origin);
			const resolvedUrl = new URL(path, baseUrl);
			return resolvedUrl.href;
		} catch (error) {
			console.warn(`[url-util] Failed to resolve URL for path: ${path}`, error);
			return path || '#';
		}
	}
</script>

<div class="sticky bottom-0">
	<div class="grid grid-cols-3">
		<a
			data-sveltekit-reload
			href={svUrl(`${data.prev}`)}
			class={cn(
				'linking flex items-center justify-center gap-2 rounded-l bg-accent-foreground py-2.5 text-accent hover:bg-muted hover:text-accent-foreground',
				!data.prev && 'pointer-events-none'
			)}
		>
			<ChevronsLeftIcon />
			<p class="hidden md:block">Chapter Sebelumnya</p>
		</a>
		<a
			href={resolve(list as '')}
			class="linking flex items-center justify-center gap-2 bg-primary py-2.5 text-primary-foreground hover:bg-muted"
		>
			<p class="hidden md:block">Daftar Chapter</p>
			<ListIcon class="block md:hidden" />
		</a>
		<a
			data-sveltekit-reload
			href={svUrl(`${data.next}`)}
			class={cn(
				'linking flex items-center justify-center gap-2 rounded-r bg-accent-foreground py-2.5 text-accent hover:bg-muted hover:text-accent-foreground',
				!data.next && 'pointer-events-none'
			)}
		>
			<p class="hidden md:block">Chapter Selanjutnya</p>
			<ChevronsRightIcon />
		</a>
	</div>
</div>

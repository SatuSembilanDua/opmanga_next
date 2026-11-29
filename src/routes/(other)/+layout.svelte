<script lang="ts">
	import { resolve } from '$app/paths';
	import ThemeButton from '#lib/components/shared/theme-button.svelte';
	import type { LayoutProps } from './$types';
	import ScrollTop from '#lib/components/shared/scroll-top.svelte';
	import KimokLogo from '#lib/components/shared/app-logo/kimok-logo.svelte';
	import NavBar from '#lib/components/shared/nav-bar.svelte';

	let { children }: LayoutProps = $props();
</script>

<div class="border-b-4 border-accent-foreground bg-primary p-4">
	<div class="flex items-center justify-between">
		<KimokLogo />
		<ThemeButton />
	</div>
</div>
<NavBar />
<div class="min-h-screen px-1 md:px-40 md:py-10">
	{@render children()}
</div>
<div class="min-h-20 border-t-4 border-accent-foreground bg-primary px-4 py-8">
	<div class="flex justify-between">
		<div class="w-full md:w-1/4">
			<KimokLogo />
			<p class="text-white">Baca Manga One Piece</p>
			<a href={resolve('')} class="linking text-secondary hover:text-secondary-foreground">
				One Piece Manga
			</a>
		</div>
	</div>
</div>
<ScrollTop />

<script lang="ts">
	import MainAppLogo from '#lib/components/shared/app-logo/main-app-logo.svelte';
	import { resolve } from '$app/paths';
	import ThemeButton from '#lib/components/shared/theme-button.svelte';
	import type { LayoutProps } from './$types';
	import ScrollTop from '#lib/components/shared/scroll-top.svelte';

	let { children }: LayoutProps = $props();
</script>

<div class="border-dialect border-b-4 bg-primary p-4">
	<div class="flex items-center justify-between">
		<MainAppLogo />
		<ThemeButton />
	</div>
</div>
<div class="min-h-screen">
	{@render children()}
</div>
<div class="border-dialect min-h-40 border-t-4 bg-primary px-4 py-8">
	<div class="flex justify-between">
		<div class="w-full md:w-1/4">
			<MainAppLogo />
			<p class="text-white">Baca Manga One Piece</p>
			<a
				href={resolve('kimok' as '')}
				class="linking text-secondary hover:text-secondary-foreground"
			>
				Komik/Manga Lainnya
			</a>
			<p class="text-xs text-white">
				Disclaimer: Situs OPManga ini tidak menyimpan file apa pun di servernya. Seluruh konten
				disediakan oleh pihak ketiga yang tidak berafiliasi.
			</p>
		</div>
	</div>
</div>
<ScrollTop />

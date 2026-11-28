<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.ico';
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { PUBLIC_APP_NAME, PUBLIC_APP_DESCRIPTION } from '$app/env/public';
	import { MetaTags } from 'svelte-meta-tags';
	import { ModeWatcher } from 'mode-watcher';

	let { children }: LayoutProps = $props();

	let app_name = PUBLIC_APP_NAME ?? '';
	let app_description = PUBLIC_APP_DESCRIPTION ?? '';
	let pageTitle = $derived(page.data.title as string);
	let finalTitle = $derived(pageTitle ? `${pageTitle} | ${app_name}` : app_name);
</script>

<MetaTags
	title={finalTitle}
	description={app_description}
	openGraph={{
		type: 'website',
		title: finalTitle,
		description: app_description,
		siteName: app_name,
		images: [
			{
				url: favicon,
				width: 256,
				height: 256,
				alt: 'OPManga logo'
			}
		]
	}}
	twitter={{
		cardType: 'summary',
		title: app_name,
		description: app_description
	}}
/>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher defaultMode="dark" />

{@render children()}

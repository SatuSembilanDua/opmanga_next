<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<div class="container mx-auto flex min-h-screen items-center px-6 py-12">
	<div class="mx-auto flex max-w-md flex-col items-center text-center">
		<div class="mx-auto flex max-w-sm flex-col items-center text-center">
			<img src="/imgs/choppersad.png" alt="Error" loading="eager" />
		</div>
		<h1 class="mt-3 text-2xl font-semibold text-primary md:text-3xl">Terjadi Kesalahan!</h1>
		<p class="mt-4 text-secondary-foreground">
			Mohon maaf terlah terjadi kesalahan saat sedang memuat konten. Silahkan refresh halaman atau
			berikut ini beberapa tautan yang berguna:
		</p>
		<div class="mt-6 flex w-full shrink-0 items-center gap-x-3 sm:w-auto">
			<a
				href={resolve('')}
				class="w-1/2 shrink-0 rounded-lg bg-primary px-5 py-2 text-sm tracking-wide text-primary-foreground transition-colors duration-200 hover:bg-accent sm:w-auto"
			>
				One Piece
			</a>
			<a
				href={resolve('/kimok' as '')}
				class="w-1/2 shrink-0 rounded-lg bg-secondary px-5 py-2 text-sm tracking-wide text-secondary-foreground transition-colors duration-200 hover:bg-accent sm:w-auto"
			>
				Komik/Manga Lain
			</a>
		</div>
	</div>
</div>

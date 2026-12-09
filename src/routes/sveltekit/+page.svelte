<script>
	const funkcioDobozok = [
		{
			nev: 'Keretrendszer',
			leiras:
				'Minden oldal egy külön mappát és .svelte fájlt kap, ezzel egyszerűsítve a projekt skálázhatóságát.'
		},
		{
			nev: 'Adatbázis-kapcsolat',
			leiras:
				'Lehetővé teszi, hogy a felhasználó által kitöltött űrlapok egy szerveren dolgozódjanak fel'
		},
		{
			nev: 'Egyszerű futtatás',
			leiras:
				'A projekt egyszeűen csomagolható és futtatható, akár lokálisan, vercellel.'
		}
	];

	const peldaKod = `<script>
	const funkcioDobozok = [
		{
			nev: 'Keretrendszer',
			leiras:
				'Minden oldal egy külön mappát és .svelte fájlt kap, ezzel egyszerűsítve a projekt skálázhatóságát.'
		},
		{
			nev: 'Adatbázis-kapcsolat',
			leiras:
				'Lehetővé teszi, hogy a felhasználó által kitöltött űrlapok egy szerveren dolgozódjanak fel'
		},
		{
			nev: 'Egyszerű futtatás',
			leiras:
				'A projekt egyszeűen csomagolható és futtatható, akár lokálisan, vercellel.'
		}
	];
<\/script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-10">
	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
			SvelteKit
		</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			A <a href="https://svelte.dev/docs/kit/introduction">Sveltekitt</a> egy webalkalmazás-keretrendszer a Svelte fölött, amely
			közös felépítést ad a front és back end összekötéséhez.
		</p>
	</section>

	<section class="grid grid-cols-1 md:grid-cols-3 gap-6">
		{#each funkcioDobozok as elem}
			<article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
				<h2 class="text-xl font-bold text-slate-900">{elem.nev}</h2>
				<p class="mt-1 text-xs font-semibold text-blue-600">{elem.szerep}</p>
				<p class="mt-4 text-sm text-slate-600 leading-relaxed flex-1">
					{elem.leiras}
				</p>
			</article>
		{/each}
	</section>
</div>`;
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-10">
	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
			SvelteKit
		</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			A <a href="https://svelte.dev/docs/kit/introduction" class="text-blue-600 hover:text-blue-800 underline underline-offset-2">Sveltekitt</a> egy webalkalmazás-keretrendszer a Svelte fölött, amely
			közös felépítést ad a front és back end összekötéséhez.
		</p>
	</section>

	<section class="grid grid-cols-1 md:grid-cols-3 gap-6">
		{#each funkcioDobozok as elem}
			<article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
				<h2 class="text-xl font-bold text-slate-900">{elem.nev}</h2>
				<p class="mt-1 text-xs font-semibold text-blue-600">{elem.szerep}</p>
				<p class="mt-4 text-sm text-slate-600 leading-relaxed flex-1">
					{elem.leiras}
				</p>
			</article>
		{/each}
	</section>

	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h2 class="text-2xl font-bold text-slate-900">Oldal kódja</h2>
		<p class="mt-2 text-sm text-slate-600">
			példának itt van ennek a lapnak a kódja.
		</p>
		<pre class="mt-4 bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs sm:text-sm leading-relaxed"><code>{peldaKod}</code></pre>
	</section>
</div>
<script>
	const funkcioDobozok = [
		{
			nev: 'Órarend-generálás',
	
			leiras:
				'A program segítségével gyorsan elkészíthető a teljes iskolai órarend úgy, hogy a tanárok, osztályok, osztálybontsok és tantárgyak ne ütközzenek egymással.'
		},
		{
			nev: 'Tantermek kezelése',
	
			leiras:
				'Jól használható termek felosztására, figyelembe véve a szabad férőhelyeket, a szakhoz kellő felszereltséget és a párhuzamos órák időzítését.'
		},
		{
			nev: 'Exportálás',
	
			leiras:
				'A program lehetőseéget ad, hogy a kész órarendet egyszerűen exportájuk, illetve megkönnyíti az egyes osztályok órarendjének külön-külön nyomtatását.'
		}
	];
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-10">
	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
			aSc Órarend
		</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			A program célja az iskolai órarendkészítés automatizálása és átlátható kezelése, ezzel felgyorsítva az adminisztrációs feladatokat.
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
		<h2 class="text-2xl font-bold text-slate-900">Program felülete</h2>
		<p class="mt-2 text-sm text-slate-600">
			Referenciakép az aScÓrarend kezelőfelületéről.
		</p>
		<figure class="mt-4">
			<img
				src="/images/asc-orarend-2026.jpg"
				alt="Az aSc Órarend kezelőfelülete és órarendtáblázata"
				class="w-full h-auto rounded-xl border border-slate-200"
			/>
		</figure>
	</section>
</div>
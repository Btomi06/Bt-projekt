<script>
	const peldak = [
		{
			cim: '1. példa — Átlag és teljesítmény-státusz automatikus kitöltése',

			kod: `# Python az Excelben (vagy adatok feldolgozása DataFrame-mel)
import pandas as pd

df = xl("A1:D6", headers=True)
df["Átlag"] = df[["Pont1", "Pont2", "Pont3"]].mean(axis=1).round(1)
df["Státusz"] = df["Átlag"].apply(lambda x: "Megfelelt" if x >= 60 else "Pótlás szükséges")
df`
		},
		{
			cim: '2. példa — Hiányzó értékek kezelése és szűrése',
			
			kod: `# Hiányzó értékek kitöltése és aktív tételek szűrése
import pandas as pd

df = xl("A1:C20", headers=True).dropna(subset=["Név"])
df["Mennyiség"] = df["Mennyiség"].fillna(0)
aktiv_tetelek = df[df["Mennyiség"] > 0]
aktiv_tetelek`
		},
		{
			cim: '3. példa — Csoportosítás és összesítő készítése',
			
			kod: `# Kategóriánkénti összeg és tételszám (Office Script / Python logika)
import pandas as pd

df = xl("A1:D50", headers=True)
osszesito = (
    df.groupby("Kategória", as_index=False)["Összeg"]
    .agg(Darab="count", Osszesen="sum")
)
osszesito`
		}
	];
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-8">

	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<span
			class="inline-block text-xs font-semibold uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-full"
		>

		</span>
		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
			Excel scriptek
		</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			Az <strong>Excel scriptek</strong> a táblázatokon végzett műveletek automatizálásra jók. Ahelyett, hogy a
			táblázatokat kézzel, manuálisan használnánk, itt a kézi munkát előre megírt kóddal automatizájuk.
		</p>
	</section>

	<!-- Egyetlen nagy doboz a 3 példával -->
	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h2 class="text-2xl font-bold text-slate-900">Gyakorlati példák</h2>


		<div class="mt-6 divide-y divide-slate-200">
			{#each peldak as pelda}
				<div class="py-7 first:pt-2 last:pb-2 space-y-4">
					<div>
						<h3 class="text-xl font-bold text-slate-900">{pelda.cim}</h3>
						<p class="mt-1.5 text-sm text-slate-600 leading-relaxed">{pelda.leiras}</p>
					</div>

					<pre
						class="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs sm:text-sm leading-relaxed"><code>{pelda.kod}</code></pre>
				</div>
			{/each}
		</div>
	</section>
</div>
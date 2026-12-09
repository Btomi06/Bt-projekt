<script>
	const komponensek = [
		{
			nev: 'XAMPP',
			
			leiras:
				'Egy csomagban nyújtja a lokális webfejlesztéshez kellő eszközöket. Segítségével saját gépünkön tudodunk futtatni és tesztelni a webes és adatbázisos alkalmazásokat.'
		},
		{
			nev: 'MySQL',
			
			leiras:
				'Az adatokat rendezett táblákban tárolja, a kapcsolódásokat pedig kulcsokkal kezeli. Az adatok létrehozásához, módosításához, törléséhez és lekérdezéséhez az SQL nyelvet használja.'
		},
		{
			nev: 'phpMyAdmin',
			
			leiras:
				'Böngészőből elérhető kezelőfelület, amely megkönnyíti az adatbázisok kezelését és lehetővé teszi, hogy SQL parancsokat futtathassunk.'
		}
	];

	const peldaSql = `-- 1. Adatbázis létrehozása és kiválasztása
CREATE DATABASE IF NOT EXISTS feleves_demo CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE feleves_demo;

-- 2. Tábla létrehozása
CREATE TABLE hallgatok (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nev VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    evfolyam INT DEFAULT 1
);

-- 3. Adatok beszúrása
INSERT INTO hallgatok (nev, email, evfolyam) VALUES
    ('Kiss Anna', 'anna@pelda.hu', 2),
    ('Nagy Péter', 'peter@pelda.hu', 1);

-- 4. Adatok lekérdezése
SELECT id, nev, email, evfolyam FROM hallgatok WHERE evfolyam >= 1;`;
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-10">

	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">

		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
			XAMPP, MySQL és phpMyAdmin
		</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			Az adatbáziskezelés iskolai környezetben három program együtes használatával valósul meg. Ezek a <strong>MySQL</strong>, a <strong>phpMyAdmin</strong> és a <strong>XAMPP.</strong>
		</p>
	</section>


	<section class="grid grid-cols-1 md:grid-cols-3 gap-6">
		{#each komponensek as elem}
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
		<h2 class="text-2xl font-bold text-slate-900">Melyik mit csinál a gyakorlatban?</h2>

		<div class="mt-6 overflow-x-auto">
			<table class="w-full text-left border-collapse text-sm">
				<thead>
					<tr class="border-b border-slate-200 bg-slate-50 text-slate-700">
						<th class="py-3 px-4 font-semibold">Program</th>
						<th class="py-3 px-4 font-semibold">Hol fut?</th>
						<th class="py-3 px-4 font-semibold">Fő feladata</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100">
					<tr>
						<td class="py-3 px-4 font-medium text-slate-900">XAMPP</td>
						<td class="py-3 px-4 text-slate-600">Helyi gépen</td>
						<td class="py-3 px-4 text-slate-600">Ez futatja az adatbázisunkat.</td>
					</tr>
					<tr>
						<td class="py-3 px-4 font-medium text-slate-900">MySQL</td>
						<td class="py-3 px-4 text-slate-600">A beállított porton</td>
						<td class="py-3 px-4 text-slate-600">Az adatbázis műveletek végrehajtása.</td>
					</tr>
					<tr>
						<td class="py-3 px-4 font-medium text-slate-900">phpMyAdmin</td>
						<td class="py-3 px-4 text-slate-600">Böngészőben</td>
						<td class="py-3 px-4 text-slate-600">Vizuális kezelőfelület.</td>
					</tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h2 class="text-2xl font-bold text-slate-900">SQL-példa</h2>
		<p class="mt-2 text-sm text-slate-600">
			Példa feladat
		</p>
		<pre class="mt-4 bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-xs sm:text-sm leading-relaxed"><code>{peldaSql}</code></pre>
	</section>
</div>
<script>
	let aktivJatek = $state('amoba'); // 'amoba' | 'aknakereso'

	const AMOBA_MERET = 10
	;
	const NYERO_HOSSZ = 5;

	let tabla = $state(Array(AMOBA_MERET * AMOBA_MERET).fill(null));
	let kovetkezo = $state('X');

	const iranyok = [
		[0, 1], 
		[1, 0],  
		[1, 1], 
		[1, -1]  
	];

	function keresOtost(t) {
		for (let r = 0; r < AMOBA_MERET; r++) {
			for (let c = 0; c < AMOBA_MERET; c++) {
				const jatekos = t[r * AMOBA_MERET + c];
				if (!jatekos) continue;

				for (const [dr, dc] of iranyok) {
					const vonal = [[r, c]];
					for (let k = 1; k < NYERO_HOSSZ; k++) {
						const nr = r + dr * k;
						const nc = c + dc * k;
						if (
							nr >= 0 &&
							nr < AMOBA_MERET &&
							nc >= 0 &&
							nc < AMOBA_MERET &&
							t[nr * AMOBA_MERET + nc] === jatekos
						) {
							vonal.push([nr, nc]);
						} else {
							break;
						}
					}

					if (vonal.length === NYERO_HOSSZ) {
						return {
							nyertes: jatekos,
							mezok: vonal.map(([sr, sc]) => sr * AMOBA_MERET + sc)
						};
					}
				}
			}
		}
		return null;
	}

	let eredmeny = $derived(keresOtost(tabla));
	let nyertes = $derived(eredmeny ? eredmeny.nyertes : null);
	let nyeroMezok = $derived(eredmeny ? eredmeny.mezok : []);
	let dontetlen = $derived(!nyertes && tabla.every((c) => c !== null));

	function lepAmoba(index) {
		if (tabla[index] || nyertes) return;
		tabla[index] = kovetkezo;
		kovetkezo = kovetkezo === 'X' ? 'O' : 'X';
	}

	function ujAmoba() {
		tabla = Array(AMOBA_MERET * AMOBA_MERET).fill(null);
		kovetkezo = 'X';
	}

	
	const SOROK = 8;
	const OSZLOPOK = 8;
	const AKNASZAM = 10;

	function ujAknaTabla() {
		const racs = Array.from({ length: SOROK }, () =>
			Array.from({ length: OSZLOPOK }, () => ({
				akna: false,
				nyitott: false,
				szomszed: 0
			}))
		);

		let lerakva = 0;
		while (lerakva < AKNASZAM) {
			const r = Math.floor(Math.random() * SOROK);
			const c = Math.floor(Math.random() * OSZLOPOK);
			if (!racs[r][c].akna) {
				racs[r][c].akna = true;
				lerakva++;
			}
		}

		for (let r = 0; r < SOROK; r++) {
			for (let c = 0; c < OSZLOPOK; c++) {
				if (racs[r][c].akna) continue;
				let db = 0;
				for (let dr = -1; dr <= 1; dr++) {
					for (let dc = -1; dc <= 1; dc++) {
						const nr = r + dr;
						const nc = c + dc;
						if (nr >= 0 && nr < SOROK && nc >= 0 && nc < OSZLOPOK && racs[nr][nc].akna) {
							db++;
						}
					}
				}
				racs[r][c].szomszed = db;
			}
		}

		return racs;
	}

	let aknaTabla = $state(ujAknaTabla());
	let vesztett = $state(false);

	function nyitUresKornyezet(r, c) {
		for (let dr = -1; dr <= 1; dr++) {
			for (let dc = -1; dc <= 1; dc++) {
				const nr = r + dr;
				const nc = c + dc;
				if (nr >= 0 && nr < SOROK && nc >= 0 && nc < OSZLOPOK) {
					const szomszed = aknaTabla[nr][nc];
					if (!szomszed.nyitott && !szomszed.akna) {
						szomszed.nyitott = true;
						if (szomszed.szomszed === 0) {
							nyitUresKornyezet(nr, nc);
						}
					}
				}
			}
		}
	}

	function kattintAkna(r, c) {
		if (vesztett || aknaTabla[r][c].nyitott) return;
		aknaTabla[r][c].nyitott = true;

		if (aknaTabla[r][c].akna) {
			vesztett = true;
			for (let i = 0; i < SOROK; i++) {
				for (let j = 0; j < OSZLOPOK; j++) {
					if (aknaTabla[i][j].akna) aknaTabla[i][j].nyitott = true;
				}
			}
			return;
		}

		if (aknaTabla[r][c].szomszed === 0) {
			nyitUresKornyezet(r, c);
		}
	}

	function ujAknakereso() {
		aknaTabla = ujAknaTabla();
		vesztett = false;
	}

	function valtsJatekot() {
		aktivJatek = aktivJatek === 'amoba' ? 'aknakereso' : 'amoba';
	}
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-6">
	<section class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
		<h1 class="text-3xl font-extrabold text-slate-900">Játékok</h1>
		<p class="mt-2 text-slate-600">
Itt játszhatsz amőbát és aknakeresőt. <strong>HAJRÁ</strong>
		</p>
	</section>


	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
		<div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
			<h2 class="text-xl font-bold text-slate-900">
				{aktivJatek === 'amoba' ? 'Amőba (15×15)' : 'Aknakereső'}
			</h2>

			<button
				type="button"
				onclick={valtsJatekot}
				class="px-4 py-2  bg-blue-600 text-white text-sm font-medium  cursor-pointer"
			>
				{aktivJatek === 'amoba' ? 'Váltás Aknakeresőre' : 'Váltás Amőbára'}
			</button>
		</div>

		{#if aktivJatek === 'amoba'}
			<div class="flex flex-col items-center gap-4">
				{#if nyertes}
					<div
						class="w-full max-w-xl text-center py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold"
					>
						Megvan az 5-ös!  <strong>{nyertes}</strong> nyert.
					</div>
				{:else if dontetlen}
					<div
						class="w-full max-w-xl text-center py-2.5 px-4 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 text-sm font-semibold"
					>
						Ez hogy sikerült?
					</div>
				{:else}
					<p class="text-sm font-medium text-slate-700">
						Következik: <strong>{kovetkezo}</strong> (Öt után nyersz.)
					</p>
				{/if}

				<div class="w-full overflow-x-auto pb-2 flex justify-center">
					<div
						class="grid gap-0.5 bg-slate-300 p-1.5 rounded-lg border border-slate-300"
						style="grid-template-columns: repeat({AMOBA_MERET}, minmax(0, 1fr));"
					>
						{#each tabla as mezo, i}
							{@const nyeroCella = nyeroMezok.includes(i)}
							<button
								type="button"
								onclick={() => lepAmoba(i)}
								class="w-6 h-6 sm:w-7 sm:h-7 text-xs sm:text-sm font-bold flex items-center justify-center rounded-xs transition-colors {nyeroCella
									? 'bg-emerald-200 text-emerald-950 ring-1 ring-emerald-500'
									: 'bg-white hover:bg-slate-100 text-slate-800'} {mezo === 'X'
									? 'text-blue-700'
									: mezo === 'O'
										? 'text-rose-600'
										: ''} {nyertes || mezo ? 'cursor-default' : 'cursor-pointer'}"
							>
								{mezo ?? ''}
							</button>
						{/each}
					</div>
				</div>

				<button
					type="button"
					onclick={ujAmoba}
					class="px-4 py-1.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
				>
					reset
				</button>
			</div>
		{:else}
			<div class="flex flex-col items-center gap-4">
				<p class="text-sm font-medium text-slate-700">
					{#if vesztett}
						Meghaltál ☠️
					{:else}
						Hajrá!
					{/if}
				</p>

				<div class="grid grid-cols-8 gap-1 bg-slate-200 p-2 rounded-lg">
					{#each aknaTabla as sor, r}
						{#each sor as cella, c}
							<button
								type="button"
								onclick={() => kattintAkna(r, c)}
								class="w-8 h-8 sm:w-9 sm:h-9 rounded text-xs sm:text-sm font-bold flex items-center justify-center cursor-pointer {cella.nyitott
									? cella.akna
										? 'bg-red-500 text-white'
										: 'bg-white text-slate-800 border border-slate-300'
									: 'bg-slate-400 hover:bg-slate-500 text-transparent'}"
							>
								{#if cella.nyitott}
									{cella.akna ? '💣' : cella.szomszed > 0 ? cella.szomszed : ''}
								{/if}
							</button>
						{/each}
					{/each}
				</div>

				<button
					type="button"
					onclick={ujAknakereso}
					class="px-4 py-1.5 rounded-lg border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
				>
					reset
				</button>
			</div>
		{/if}
	</section>
</div>
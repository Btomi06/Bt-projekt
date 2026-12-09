<script>
	import katex from 'katex';
	import 'katex/dist/katex.min.css';

	const peldak = [
		{
			cim: 'Másodfokú egyenlet megoldóképlete',
			latex: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
		},
		{
			cim: 'Logaritmus azonosság',
			latex: '\\log_a(u \\cdot v) = \\log_a u + \\log_a v \\quad (a > 0, a \\neq 1, u, v > 0)'
		},
		{
			cim: 'Határozott integrál',
			latex: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)'
		},
		{
			cim: 'Összegzés',
			latex: 'S_n = \\sum_{k=1}^{n} a_k = \\frac{n(a_1 + a_n)}{2}'
		},
		{
			cim: 'Mátrix',
			latex:
				'A = \\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix} '
		}
	];

	function renderFormula(latex) {
		return katex.renderToString(latex, {
			throwOnError: false,
			displayMode: true
		});
	}
</script>

<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-8">

	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">

		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">LaTeX</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
			A <strong>LaTeX</strong> egy formázó rendszer, általában
			matematikai képleteket szoktunk kirajzoltatni vele. Segítségével a törtek, gyökök,
			mátrixok a megfelelő, formázott módon jelennek meg.
		</p>
	</section>


	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 ">
		<h2 class="text-2xl font-bold text-slate-900">Példák és kirajzolt képletek</h2>
	

		<div class="mt-6 divide-y divide-slate-200">
			{#each peldak as pelda}
				<div class="py-6 first:pt-2 last:pb-2 flex flex-col gap-3">
					<div class="text-sm font-semibold text-slate-700">{pelda.cim}</div>

					<!-- Kirajzolt képlet -->
					<div class="overflow-x-auto py-2 px-4 bg-slate-50 rounded-xl border border-slate-200/80 text-slate-900">
						{@html renderFormula(pelda.latex)}
					</div>

					<!-- Forráskód -->
					<code class="text-xs sm:text-sm bg-slate-900 text-emerald-300 px-3.5 py-2.5 rounded-lg overflow-x-auto">
						{pelda.latex}
					</code>
				</div>
			{/each}
		</div>
	</section>
</div>
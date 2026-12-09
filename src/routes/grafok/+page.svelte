<script>
	import { onMount, onDestroy } from 'svelte';
	import { Network } from 'vis-network';

	let container1;
	let container2;
	let container3;

	let net1;
	let net2;
	let net3;

	const kozosCsucsStilus = {
		shape: 'circle',
		color: {
			background: '#93c5fd',
			border: '#2563eb',
			highlight: {
				background: '#60a5fa',
				border: '#1d4ed8'
			}
		},
		font: {
			color: '#0f172a',
			size: 15,
			bold: true
		},
		borderWidth: 2
	};

	const kozosElStilus = {
		arrows: {
			to: {
				enabled: true,
				scaleFactor: 0.75
			}
		},
		color: {
			color: '#3b82f6',
			highlight: '#1d4ed8'
		},
		width: 1.75,
		smooth: {
			enabled: true,
			type: 'curvedCW',
			roundness: 0.2
		}
	};

	const kozosBeallitasok = {
		interaction: {
			dragNodes: true,
			dragView: true,
			zoomView: false,
			hover: true
		},
		physics: {
			enabled: true,
			barnesHut: {
				gravitationalConstant: -2500,
				springLength: 95,
				springConstant: 0.04
			},
			stabilization: {
				iterations: 120
			}
		}
	};

	onMount(() => {
		const data1 = {
			nodes: [
				{ id: 0, label: '0', x: -160, y: 80 },
				{ id: 1, label: '1', x: -50, y: -20 },
				{ id: 2, label: '2', x: 80, y: -90 },
				{ id: 3, label: '3', x: 50, y: 10 },
				{ id: 4, label: '4', x: 80, y: -170 },
				{ id: 5, label: '5', x: 80, y: 110 },
				{ id: 6, label: '6', x: -240, y: 170 },
				{ id: 7, label: '7', x: -50, y: 110 },
				{ id: 8, label: '8', x: 140, y: 10 },
				{ id: 9, label: '9', x: 220, y: 10 },
				{ id: 10, label: '10', x: -120, y: 110 },
				{ id: 11, label: '11', x: -110, y: 170 },
				{ id: 12, label: '12', x: 10, y: 110 },
				{ id: 13, label: '13', x: -175, y: 170 },
				{ id: 14, label: '14', x: 165, y: 110 }
			],
			edges: [
				{ from: 0, to: 1 },
				{ from: 0, to: 6 },
				{ from: 0, to: 11 },
				{ from: 0, to: 13 },
				{ from: 1, to: 2 },
				{ from: 1, to: 7 },
				{ from: 1, to: 10 },
				{ from: 1, to: 12 },
				{ from: 2, to: 3 },
				{ from: 2, to: 4 },
				{ from: 2, to: 8 },
				{ from: 2, to: 9 },
				{ from: 3, to: 5 },
				{ from: 3, to: 14 }
			]
		};
		const data2 = {
			nodes: [
				{ id: 'A', label: 'A', x: 0, y: -110 },
				{ id: 'B', label: 'B', x: 110, y: -30 },
				{ id: 'C', label: 'C', x: 70, y: 100 },
				{ id: 'D', label: 'D', x: -70, y: 100 },
				{ id: 'E', label: 'E', x: -110, y: -30 },
				{ id: 'F', label: 'F', x: 0, y: 0 }
			],
			edges: [
				{ from: 'A', to: 'B' },
				{ from: 'B', to: 'C' },
				{ from: 'C', to: 'D' },
				{ from: 'D', to: 'E' },
				{ from: 'E', to: 'A' },
				{ from: 'A', to: 'F' },
				{ from: 'F', to: 'C' },
				{ from: 'F', to: 'E' }
			]
		};
		const data3 = {
			nodes: [
				{ id: 16, label: '16', x: -110, y: -120 },
				{ id: 15, label: '15', x: -100, y: -30 },
				{ id: 17, label: '17', x: -95, y: 60 },
				{ id: 18, label: '18', x: -105, y: 150 },
				{ id: 20, label: '20', x: 90, y: -70 },
				{ id: 21, label: '21', x: 40, y: 50 },
				{ id: 22, label: '22', x: 140, y: 50 }
			],
			edges: [
				{ from: 16, to: 15 },
				{ from: 15, to: 17 },
				{ from: 18, to: 17 },
				{ from: 20, to: 21 },
				{ from: 20, to: 22 },
				{ from: 21, to: 22 }
			]
		};

		const opciok = {
			nodes: kozosCsucsStilus,
			edges: kozosElStilus,
			...kozosBeallitasok
		};

		net1 = new Network(container1, data1, opciok);
		net2 = new Network(container2, data2, opciok);
		net3 = new Network(container3, data3, opciok);
	});

	onDestroy(() => {
		net1?.destroy();
		net2?.destroy();
		net3?.destroy();
	});
</script>
<div class="max-w-5xl mx-auto w-full px-6 py-10 space-y-8">
<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">

		<h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">Interaktív gráfok</h1>
		<p class="mt-3 text-slate-600 leading-relaxed">
		Itt interaktív <strong>gráfok</strong> találhatók. Ezeket a <a href="https://visjs.github.io/vis-network/examples/" class="text-blue-600 hover:text-blue-800 underline underline-offset-2"> Vis Network</a> oldaláról importáltam be.
		</p>
	</section>


	<section class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
		<h2 class="text-2xl font-bold text-slate-900">Gráf példák</h2>
		<p class="mt-1 text-sm text-slate-600">
		A gráfok interaktívak, játsz velük, ha van kedved!
		</p>

		<div class="mt-6 divide-y divide-slate-200">
			<div class="py-7 first:pt-2 space-y-3">
				<h3 class="text-lg font-bold text-slate-900">1. gráf</h3>

				<div
					bind:this={container1}
					class="w-full h-[360px] rounded-xl border border-slate-200 bg-slate-50/60"
				></div>
			</div>

			<!-- 2. gráf -->
			<div class="py-7 space-y-3">
				<h3 class="text-lg font-bold text-slate-900">2.gráf</h3>

				<div
					bind:this={container2}
					class="w-full h-[340px] rounded-xl border border-slate-200 bg-slate-50/60"
				></div>
			</div>

			<!-- 3. gráf -->
			<div class="py-7 last:pb-2 space-y-3">
				<h3 class="text-lg font-bold text-slate-900">
					3. gráf
				</h3>

				<div
					bind:this={container3}
					class="w-full h-[340px] rounded-xl border border-slate-200 bg-slate-50/60"
				></div>
			</div>
		</div>
	</section>
</div>
<script>
	import {
		Database,
		FileText,
		Code2,
		FileSpreadsheet,
		Share2,
		Gamepad2,
		ShieldCheck,
		Globe,
        Clock

	} from 'lucide-svelte';

	
	

	const temak = [
		{
			cim: 'XAMPP, MySQL és phpMyAdmin',
			leiras: 'Lokális adatbáziskezelés',
			utvonal: '/xampp-mysql',
			ikon: Database,
			szin: 'text-orange-600 group-hover:text-orange-500'
		},
		{
			cim: 'LaTeX',
			leiras: 'Tudományos képletek formázása',
			utvonal: '/latex',
			ikon: FileText,
			szin: 'text-emerald-600 group-hover:text-emerald-500'
		},
		
		{
			cim: 'Excel & Python',
			leiras: 'Automatizálás az Excellben',
			utvonal: '/excel-python',
			ikon: FileSpreadsheet,
			szin: 'text-green-600 group-hover:text-green-500'
		},
		{
			cim: 'Gráfok',
			leiras: 'Interaktív gárfok',
			utvonal: '/grafok',
			ikon: Share2,
			szin: 'text-blue-600 group-hover:text-blue-500'
		},
		{
			cim: 'Játékok',
			leiras: 'Aknakereső és Amőba',
			utvonal: '/jatekok',
			ikon: Gamepad2,
			szin: 'text-purple-600 group-hover:text-purple-500'
		},
		{
			cim: 'aScÓrarend',
			leiras: 'Órarendtervező program',
			utvonal: '/fullstack',
			ikon: Clock,
			szin: 'text-indigo-600 group-hover:text-indigo-500'
		},{
			cim: 'Sveltekit',
			leiras: 'Webfejlesztési keretrendszer',
			utvonal: '/sveltekit',
			ikon: Globe,
			szin: 'text-orange-600 group-hover:text-orange-500'
		},
	];
</script>

<div class="flex-1 flex flex-col items-center justify-center px-6 py-12">

	<div class="text-center mb-12">
		<h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
			Bankó Tamás Projektje
		</h1>
		<p class="mt-3 text-lg text-slate-600">
			A félév során tanultak bemutatása.
		</p>
	</div>


	<div class="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
		{#each temak as tema}
			<a
				href={tema.utvonal}
				class="group w-full max-w-[280px] aspect-square bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-400 hover:-translate-y-1.5 transition-all duration-200 flex flex-col items-center justify-center text-center"
			>
				<div class="mb-5 p-4 rounded-2xl bg-slate-50 group-hover:bg-blue-50/60 transition-colors">
					<tema.ikon size={56} strokeWidth={1.75} class={tema.szin} />
				</div>

				<h2 class="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
					{tema.cim}
				</h2>

				<p class="mt-2 text-sm text-slate-500 line-clamp-2">
					{tema.leiras}
				</p>
			</a>
		{/each}
	</div>
</div>
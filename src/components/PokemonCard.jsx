// Cor de cada tipo: um ponto colorido discreto ao lado do nome (classes escritas por completo)
const coresTipo = {
  normal: 'bg-stone-400', fire: 'bg-orange-500', water: 'bg-sky-500', grass: 'bg-green-500',
  electric: 'bg-yellow-400', ice: 'bg-cyan-300', fighting: 'bg-red-600', poison: 'bg-purple-500',
  ground: 'bg-amber-600', flying: 'bg-indigo-300', psychic: 'bg-pink-500', bug: 'bg-lime-500',
  rock: 'bg-yellow-700', ghost: 'bg-violet-600', dragon: 'bg-indigo-600', dark: 'bg-stone-600',
  steel: 'bg-slate-400', fairy: 'bg-pink-300',
}

const nomesStatus = {
  hp: 'HP', attack: 'Ataque', defense: 'Defesa',
  'special-attack': 'Atq. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidade',
}

export function TipoBadge({ tipo }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-zinc-800 px-2 py-0.5 text-xs capitalize text-zinc-300">
      <span className={`h-1.5 w-1.5 rounded-full ${coresTipo[tipo] ?? 'bg-zinc-500'}`} aria-hidden="true" />
      {tipo}
    </span>
  )
}

const numero = (id) => `#${String(id).padStart(4, '0')}`

// Card completo (resultado da busca)
export function PokemonCard({ pokemon }) {
  return (
    <article className="overflow-hidden rounded-lg border border-zinc-800 md:grid md:grid-cols-[280px_1fr]">
      <div className="flex items-center justify-center bg-zinc-900 p-8">
        <img src={pokemon.imagem} alt={pokemon.nome} className="h-48 w-48 object-contain" />
      </div>

      <div className="space-y-6 p-6">
        <div>
          <p className="font-mono text-xs text-zinc-500">{numero(pokemon.id)}</p>
          <h2 className="text-2xl font-semibold capitalize tracking-tight">{pokemon.nome}</h2>
          <div className="mt-2 flex gap-1.5">
            {pokemon.tipos.map((tipo) => <TipoBadge key={tipo} tipo={tipo} />)}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-zinc-500">Altura</dt>
            <dd className="tabular-nums">{pokemon.altura} m</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">Peso</dt>
            <dd className="tabular-nums">{pokemon.peso} kg</dd>
          </div>
        </dl>

        <ul className="space-y-2">
          {pokemon.status.map((s) => (
            <li key={s.nome} className="grid grid-cols-[88px_32px_1fr] items-center gap-3 text-xs">
              <span className="text-zinc-500">{nomesStatus[s.nome] ?? s.nome}</span>
              <span className="text-right tabular-nums text-zinc-300">{s.valor}</span>
              <div className="h-1 overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full rounded-full bg-zinc-300" style={{ width: `${Math.min(100, (s.valor / 180) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

// Card compacto (destaques)
export function PokemonMiniCard({ pokemon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group rounded-lg border border-zinc-800 p-4 text-left transition-colors hover:border-zinc-600"
    >
      <img src={pokemon.imagem} alt={pokemon.nome} className="mx-auto h-20 w-20 object-contain transition group-hover:scale-105" loading="lazy" />
      <p className="mt-3 font-mono text-[10px] text-zinc-500">{numero(pokemon.id)}</p>
      <p className="text-sm capitalize text-zinc-200">{pokemon.nome}</p>
    </button>
  )
}

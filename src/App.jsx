import { useEffect, useState } from 'react'
import { buscarPokemon, buscarVarios, NaoEncontradoError } from './services/pokeapi.js'
import { PokemonCard, PokemonMiniCard } from './components/PokemonCard.jsx'
import { Carregando, Erro, NaoEncontrado } from './components/Estados.jsx'
import { IconeBusca } from './components/Icones.jsx'

const IDS_DESTAQUE = [1, 4, 7, 25, 39, 94, 133, 150]

function App() {
  // ---------- Parte 1: async/await chamado dentro do useEffect (carrega os destaques) ----------
  const [destaques, setDestaques] = useState([])
  const [carregandoDestaques, setCarregandoDestaques] = useState(true)
  const [erroDestaques, setErroDestaques] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    // O useEffect não pode ser async, então criamos uma função async dentro dele
    const controle = new AbortController()

    async function carregarDestaques() {
      setCarregandoDestaques(true)
      setErroDestaques(null)
      try {
        const lista = await buscarVarios(IDS_DESTAQUE, { signal: controle.signal })
        setDestaques(lista)
      } catch (erro) {
        if (erro.name !== 'AbortError') setErroDestaques('Não foi possível carregar os destaques. Verifique sua conexão.')
      } finally {
        if (!controle.signal.aborted) setCarregandoDestaques(false)
      }
    }

    carregarDestaques()
    // Cleanup: cancela a requisição se o componente for desmontado antes de terminar
    return () => controle.abort()
  }, [tentativa])

  // ---------- Parte 2: busca disparada pelo formulário ----------
  const [termo, setTermo] = useState('')
  const [termoBuscado, setTermoBuscado] = useState('')
  // status: 'idle' | 'loading' | 'success' | 'error' | 'notfound'
  const [status, setStatus] = useState('idle')
  const [pokemon, setPokemon] = useState(null)
  const [mensagemErro, setMensagemErro] = useState('')
  const [erroCampo, setErroCampo] = useState('')

  async function pesquisar(valor) {
    if (String(valor).trim() === '') {
      setErroCampo('Digite um nome ou número.')
      return
    }
    setErroCampo('')
    setTermoBuscado(String(valor).trim())
    setStatus('loading')
    setPokemon(null)

    try {
      const resultado = await buscarPokemon(valor)
      setPokemon(resultado)
      setStatus('success')
    } catch (erro) {
      if (erro instanceof NaoEncontradoError) {
        setStatus('notfound') // Parte 3: tratamento do 404
      } else if (erro instanceof TypeError) {
        setMensagemErro('Falha na conexão. Verifique sua internet e tente novamente.')
        setStatus('error')
      } else {
        setMensagemErro(erro.message)
        setStatus('error')
      }
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    // A busca acionada por botão fica no evento de submit, não no useEffect
    pesquisar(termo)
  }

  function limpar() {
    setTermo('')
    setTermoBuscado('')
    setPokemon(null)
    setStatus('idle')
    setErroCampo('')
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-4xl px-5 py-3 text-sm font-semibold tracking-tight">pokédex</div>
      </header>

      <main className="mx-auto max-w-4xl space-y-12 px-5 py-12">
        <section>
          <h1 className="text-2xl font-semibold tracking-tight">Buscar Pokémon</h1>
          <p className="mt-1 text-sm text-zinc-500">Pelo nome ou número, direto da PokeAPI.</p>

          <form onSubmit={handleSubmit} className="mt-6 flex max-w-xl gap-2" noValidate>
            <div className="relative flex-1">
              <IconeBusca className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                placeholder="pikachu, 25..."
                aria-label="Buscar Pokémon"
                className={`h-10 w-full rounded-md border bg-zinc-900 pl-9 pr-3 text-sm outline-none placeholder:text-zinc-600 ${
                  erroCampo ? 'border-red-500' : 'border-zinc-800 focus:border-zinc-500'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-10 rounded-md bg-zinc-100 px-4 text-sm font-medium text-zinc-900 hover:bg-white disabled:opacity-50"
            >
              {status === 'loading' ? 'Buscando...' : 'Buscar'}
            </button>
          </form>
          {erroCampo && <p className="mt-2 text-xs text-red-400">{erroCampo}</p>}
        </section>

        {/* Resultado da busca: um bloco para cada estado */}
        {status !== 'idle' && (
          <section aria-live="polite">
            {status === 'loading' && <Carregando texto={`Buscando “${termoBuscado}”...`} />}
            {status === 'error' && <Erro mensagem={mensagemErro} onTentarNovamente={() => pesquisar(termoBuscado)} />}
            {status === 'notfound' && <NaoEncontrado termo={termoBuscado} onLimpar={limpar} />}
            {status === 'success' && pokemon && (
              <div className="space-y-3">
                <PokemonCard pokemon={pokemon} />
                <button onClick={limpar} className="text-xs text-zinc-500 hover:text-zinc-200">Limpar busca</button>
              </div>
            )}
          </section>
        )}

        <section>
          <h2 className="mb-4 text-sm text-zinc-500">Destaques</h2>
          {carregandoDestaques && <Carregando texto="Carregando destaques..." />}
          {erroDestaques && <Erro mensagem={erroDestaques} onTentarNovamente={() => setTentativa((t) => t + 1)} />}
          {!carregandoDestaques && !erroDestaques && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {destaques.map((p) => (
                <PokemonMiniCard
                  key={p.id}
                  pokemon={p}
                  onClick={() => {
                    setTermo(p.nome)
                    pesquisar(p.nome)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        Dados da <a href="https://pokeapi.co" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-zinc-300">PokeAPI</a> · Entregável 6
      </footer>
    </div>
  )
}

export default App

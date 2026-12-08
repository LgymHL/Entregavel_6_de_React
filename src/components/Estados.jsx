import { IconeAlerta, IconeBusca } from './Icones.jsx'

// Componentes visuais para cada estado da requisição

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-sm text-zinc-500">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-800 border-t-zinc-300" />
      <p>{texto}</p>
    </div>
  )
}

export function Erro({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-900 bg-red-950/30 p-4 text-sm">
      <IconeAlerta className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
      <div className="flex-1">
        <p className="font-medium text-red-300">Algo deu errado</p>
        <p className="mt-0.5 text-red-300/80">{mensagem}</p>
        {onTentarNovamente && (
          <button onClick={onTentarNovamente} className="mt-3 text-red-300 underline underline-offset-4 hover:text-red-200">
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-zinc-800 px-6 py-14 text-center">
      <IconeBusca className="h-6 w-6 text-zinc-500" />
      <h2 className="mt-4 font-medium">Nenhum Pokémon encontrado</h2>
      <p className="mt-1 max-w-sm text-sm text-zinc-500">
        Nada para <span className="text-zinc-300">“{termo}”</span>. Confira a grafia ou tente um número de 1 a 1025.
      </p>
      <button onClick={onLimpar} className="mt-6 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white">
        Limpar busca
      </button>
    </div>
  )
}

const BASE_URL = 'https://pokeapi.co/api/v2'

// Erro específico para diferenciar "não encontrado" (404) de outros erros
export class NaoEncontradoError extends Error {
  constructor(termo) {
    super(`Nenhum Pokémon encontrado para "${termo}".`)
    this.name = 'NaoEncontradoError'
  }
}

// Converte a resposta da API em um objeto simples para a interface
function mapearPokemon(dados) {
  return {
    id: dados.id,
    nome: dados.name,
    imagem:
      dados.sprites?.other?.['official-artwork']?.front_default ?? dados.sprites?.front_default,
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10, // decímetros -> metros
    peso: dados.weight / 10, // hectogramas -> kg
    status: dados.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
  }
}

export async function buscarPokemon(termo, { signal } = {}) {
  const busca = String(termo).trim().toLowerCase()
  const resposta = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(busca)}`, { signal })

  // fetch NÃO lança erro para 404/500: é preciso checar response.ok
  if (resposta.status === 404) throw new NaoEncontradoError(termo)
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status} ao consultar a PokeAPI.`)

  return mapearPokemon(await resposta.json())
}

export async function buscarVarios(ids, { signal } = {}) {
  return Promise.all(ids.map((id) => buscarPokemon(id, { signal })))
}

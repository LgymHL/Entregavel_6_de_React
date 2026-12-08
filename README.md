# Entregável 6 – Consumo de API Pública

**Pokédex React**: buscador que consome a [PokeAPI](https://pokeapi.co) com estados de carregamento, erro, sucesso e "não encontrado", exibindo os dados em cards estilizados com Tailwind CSS.

## O que foi feito

- **Parte 1 – Exercício guiado:** função assíncrona `carregarDestaques` (async/await) criada e chamada **dentro do `useEffect`**, com `AbortController` no cleanup para cancelar a requisição se o componente desmontar.
- **Parte 2 – Mini projeto:**
  - formulário de busca controlado com `useState`;
  - tratamento dos estados **Loading** (spinner), **Error** (falha de conexão/HTTP, com botão "Tentar novamente") e **Success** (card com imagem, tipos, altura, peso e atributos);
  - a busca é disparada no `onSubmit` do formulário (não no `useEffect`), como pede a dica.
- **Parte 3 – Desafio:** quando a API responde **404**, é exibida uma tela amigável de "Nenhum Pokémon encontrado" com o botão **Limpar** para resetar a busca.

## Estrutura

```
src/
├── App.jsx                    # estados e fluxo da busca
├── services/pokeapi.js        # fetch + checagem de response.ok + erro 404 específico
└── components/
    ├── PokemonCard.jsx        # card completo, card compacto e badge de tipo
    └── Estados.jsx            # Carregando, Erro, NaoEncontrado
```

## Como rodar

```bash
npm install
npm run dev
```

Teste com `pikachu`, `25`, `charizard` (sucesso) e `digimon` (404).

## Parte 4 – Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API?**

Buscar dados é um **efeito colateral**: algo que acontece fora do fluxo de renderização (comunicação com um sistema externo). O corpo do componente deve ser "puro" — só calcular o JSX a partir de props e estado. Se o `fetch` fosse feito direto no corpo, ele rodaria em **todo render**, e como o resultado atualiza o estado (que causa outro render), teríamos um loop infinito de requisições. O `useEffect` roda **depois** que a tela foi pintada, e o array de dependências controla exatamente quando a requisição deve acontecer (`[]` = só ao montar; `[id]` = quando o id mudar). Ele ainda oferece o **cleanup**, onde podemos cancelar a requisição com `AbortController` e evitar atualizar o estado de um componente que já saiu da tela. (Quando a busca é disparada por uma ação do usuário, como um clique, o lugar certo é o próprio manipulador do evento.)

**Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

São dois tipos de falha diferentes:

- **Erro de rede** (sem internet, DNS, CORS, servidor fora do ar): a promise do `fetch` é **rejeitada** e lança um `TypeError`. O `try/catch` em volta do `await` captura essa exceção, e podemos mostrar "Falha na conexão" em vez de quebrar a aplicação.
- **Erro HTTP** (404, 500...): o servidor respondeu, então o `fetch` **não lança erro**: a promise é resolvida normalmente. Por isso é preciso checar `response.ok` (true apenas para status 200–299) e, se for falso, lançar um erro manualmente (`throw new Error(...)`). Assim esse erro também cai no `catch`. Olhando `response.status`, conseguimos ainda diferenciar casos, como o 404 tratado aqui como "não encontrado".

Juntos, eles garantem que todo caminho termine em um estado conhecido (loading → success / error / notfound) e que o usuário sempre receba um feedback claro.

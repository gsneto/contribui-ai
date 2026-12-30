# Contribui Aí

![Contribui Aí — ache sua primeira good first issue](docs/preview.svg)

**Site no ar:** https://gsneto.github.io/contribui-ai/

**Quer fazer sua primeira contribuição aqui? Comece por uma destas:**

1. [#4 Adicionar aria-label descritivo nos links de issues](https://github.com/gsneto/contribui-ai/issues/4)
2. [#11 Traduzir o README para inglês](https://github.com/gsneto/contribui-ai/issues/11)
3. [#13 Adicionar testes para ordenação por nome](https://github.com/gsneto/contribui-ai/issues/13)
4. [#19 Adicionar favicon simples](https://github.com/gsneto/contribui-ai/issues/19)
5. [#6 Adicionar projeto brasileiro de acessibilidade à lista](https://github.com/gsneto/contribui-ai/issues/6)

Comenta na issue antes de começar, pra ninguém duplicar o trabalho. PR pequeno e bem explicado é muito bem-vindo.

Site estático em PT-BR para ajudar iniciantes a encontrar projetos open source
brasileiros e issues boas para a primeira contribuição.

A ideia é simples: em vez de a pessoa abrir o GitHub e travar sem saber por
onde começar, ela filtra projetos por linguagem, nível e área, abre a busca de
issues do GitHub e escolhe uma tarefa pequena para tentar.

## O que tem aqui

- Lista curada de projetos open source brasileiros ou ligados à comunidade BR
- Busca textual sem depender de acento
- Filtros por linguagem, nível e área
- Ordenação recomendada para quem está começando
- Links diretos para issues abertas com `good first issue` e `help wanted`
- Layout responsivo, pensado para celular
- Sem backend, sem banco de dados e sem chave de API

## Como rodar

Você só precisa de um servidor estático simples.

Com Python:

```bash
npm start
```

Depois abra:

```text
http://localhost:8000
```

Sem npm, o comando equivalente é:

```bash
python3 -m http.server 8000
```

## Como testar

Os testes usam o test runner nativo do Node, sem dependências pesadas:

```bash
npm test
```

## Estrutura

```text
.
├── index.html
├── styles.css
├── package.json
├── src/
│   ├── app.js        # monta a interface no navegador
│   ├── filter.js     # busca, filtros e ordenação (lógica testável)
│   └── projects.js   # lista curada de projetos
├── tests/
│   └── filter.test.js
└── docs/
    └── issues-iniciais.md
```

## Como adicionar um projeto

Edite `src/projects.js` e adicione um item com:

- `id` único em letras minúsculas e hífen
- `name` legível
- `repo` no formato `dono/repositorio`
- `description` curta e honesta
- `languages`, `areas` e `contributionTypes`
- `level`: `iniciante`, `intermediário` ou `avançado`
- `labels` usadas nas buscas de issues
- `note` com uma dica prática para quem vai contribuir

Antes de abrir PR, confira se o repositório é público, aceita contribuições e
se a descrição não promete o que o projeto não entrega. Não invente número de
stars, downloads, contribuidores ou atividade.

## Contribuições reais

Este projeto existe para facilitar contribuição de verdade. Valem código,
testes, documentação, tradução, acessibilidade, curadoria com fonte, correção
de dados e revisão cuidadosa.

Não valem PR vazio, mudança cosmética sem propósito, spam de links ou
contribuição feita só para inflar gráfico. Se a mudança não ajuda ninguém, ela
não está pronta.

Leia também [CONTRIBUTING.md](CONTRIBUTING.md) e
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Licença

MIT. Veja [LICENSE](LICENSE).

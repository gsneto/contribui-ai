# Issues iniciais sugeridas

Estas issues foram pensadas para abrir o repositório com tarefas reais,
variadas e de tamanhos diferentes. Ao publicar cada uma, copie título,
contexto e critérios de aceite, e aplique as labels sugeridas.

Regra geral: contribuição precisa ajudar quem usa o site. Nada de tarefa
inventada só para gerar PR.

---

## 1. Adicionar filtro por tipo de contribuição

**Contexto:** Hoje dá para filtrar por linguagem, nível e área. Quem quer
começar escrevendo documentação, por exemplo, ainda precisa ler card por card.

**Critérios de aceite:**

- Novo select “Tipo de contribuição” com opções vindas de `contributionTypes`
- Filtro funciona junto com busca, linguagem, nível e área
- Botão “Limpar filtros” volta o select para “Todos”
- Teste cobre o novo filtro em `tests/filter.test.js`

**Labels sugeridas:** `enhancement`, `good first issue`, `frontend`

## 2. Mostrar quantos projetos existem por nível no topo da lista

**Contexto:** Um resumo curto ajuda a pessoa a entender a lista antes de
filtrar, sem inventar métrica externa.

**Critérios de aceite:**

- Resumo calculado a partir de `src/projects.js`
- Texto em PT-BR claro, por exemplo “12 projetos: 9 para iniciante…”
- Resumo atualiza quando a lista muda
- Nenhum número fixo escrito à mão no HTML

**Labels sugeridas:** `enhancement`, `good first issue`, `ux`

## 3. Melhorar foco visível dos cards e botões

**Contexto:** Quem navega por teclado precisa enxergar onde está. O foco atual
existe, mas pode ficar mais consistente nos botões dos cards.

**Critérios de aceite:**

- Todos os links e botões têm foco visível com contraste suficiente
- Ordem de tabulação segue a ordem visual
- Teste manual descrito no PR: navegar só com Tab do topo até os cards

**Labels sugeridas:** `accessibility`, `good first issue`, `frontend`

## 4. Adicionar `aria-label` descritivo nos links de issues

**Contexto:** Vários cards têm botões com o mesmo texto “Good first issues”.
Para leitor de tela, é melhor dizer de qual projeto é cada link.

**Critérios de aceite:**

- Links incluem o nome do projeto no nome acessível
- Texto visível continua curto
- Nenhuma mudança visual indesejada

**Labels sugeridas:** `accessibility`, `good first issue`

## 5. Criar página ou seção “antes do primeiro PR”

**Contexto:** Muita gente trava antes do código: fork, branch, commit e PR.
Uma seção curta e direta pode reduzir esse medo.

**Critérios de aceite:**

- Explica fork, branch, commit e PR em linguagem simples
- Inclui exemplo de comentário educado pedindo uma issue
- Não promete que todo PR será aceito
- Fica legível no celular

**Labels sugeridas:** `documentation`, `good first issue`, `content`

## 6. Adicionar projeto brasileiro de acessibilidade à lista

**Contexto:** A lista atual tem comunidade, dados, API e educação, mas falta um
projeto brasileiro focado em acessibilidade.

**Critérios de aceite:**

- Repositório público e ativo o bastante para receber contribuição
- Descrição curta, nível honesto e áreas corretas em `src/projects.js`
- PR explica por que o projeto é bom para iniciantes
- Sem métrica inventada

**Labels sugeridas:** `data`, `good first issue`, `help wanted`

## 7. Adicionar projeto brasileiro em Go ou Rust

**Contexto:** As linguagens atuais concentram Python, JavaScript e Markdown.
Um projeto em Go ou Rust amplia as opções de quem estuda essas linguagens.

**Critérios de aceite:**

- Projeto brasileiro ou mantido por comunidade brasileira
- Issues públicas ou guia de contribuição claro
- Entrada completa em `src/projects.js`
- `npm test` passando

**Labels sugeridas:** `data`, `good first issue`

## 8. Validar links dos projetos listados

**Contexto:** Link quebrado frustra quem está começando. Uma checagem simples,
manual ou automatizada, ajuda a manter a lista confiável.

**Critérios de aceite:**

- Lista de links conferida e resultado descrito no PR ou na issue
- Links quebrados corrigidos ou projeto removido com justificativa
- Se criar script, ele roda sem chave de API

**Labels sugeridas:** `maintenance`, `help wanted`, `data`

## 9. Permitir compartilhar filtros pela URL

**Contexto:** Se alguém encontra uma combinação boa de filtros, seria útil
mandar o link para outra pessoa já filtrado.

**Critérios de aceite:**

- Busca e filtros refletem na query string
- Abrir a URL com parâmetros aplica os filtros
- Limpar filtros limpa também a URL
- Não quebra o uso sem JavaScript de histórico

**Labels sugeridas:** `enhancement`, `frontend`

## 10. Adicionar modo escuro respeitando preferência do sistema

**Contexto:** Muita gente estuda à noite. Um tema escuro simples, com contraste
cuidado, melhora a leitura.

**Critérios de aceite:**

- Usa `prefers-color-scheme: dark`
- Texto, cards, inputs e botões continuam legíveis
- Foco visível continua claro nos dois temas
- Sem biblioteca externa

**Labels sugeridas:** `enhancement`, `accessibility`, `frontend`

## 11. Traduzir o README para inglês

**Contexto:** Um README em inglês ajuda mantenedores de outros países a entender
o projeto e pode atrair revisão de qualidade.

**Critérios de aceite:**

- Arquivo `README.en.md` fiel ao README em PT-BR
- Link entre os dois READMEs
- Termos técnicos consistentes
- Nenhuma promessa nova que não exista no original

**Labels sugeridas:** `translation`, `documentation`, `good first issue`

## 12. Revisar textos da página para linguagem simples

**Contexto:** Quem está começando pode não conhecer termos como “fork”, “branch”
ou “label”. O texto principal deve explicar sem infantilizar.

**Critérios de aceite:**

- Revisão de hero, filtros, cards e seção “Como começar”
- Termos técnicos explicados na primeira vez que aparecem
- Frases curtas e diretas
- Mudanças listadas no PR com antes/depois quando fizer sentido

**Labels sugeridas:** `content`, `documentation`, `good first issue`

## 13. Adicionar testes para ordenação por nome

**Contexto:** A ordenação por nome existe, mas merece teste próprio para não
quebrar em refatoração futura.

**Critérios de aceite:**

- Teste em `tests/filter.test.js`
- Cobre acentos e maiúsculas/minúsculas de forma razoável
- `npm test` passando

**Labels sugeridas:** `tests`, `good first issue`

## 14. Adicionar testes para projetos sem campos opcionais

**Contexto:** A lógica de filtro deve continuar funcionando se um projeto futuro
não tiver `note` ou tiver listas vazias.

**Critérios de aceite:**

- Teste com objeto mínimo de projeto
- Busca e filtros não quebram
- Se precisar ajustar `src/filter.js`, mudança pequena e explicada

**Labels sugeridas:** `tests`, `good first issue`

## 15. Mostrar tipos de contribuição com ícones ou selos melhores

**Contexto:** Hoje os tipos de contribuição aparecem como texto corrido no card.
Selos pequenos podem facilitar a leitura rápida.

**Critérios de aceite:**

- Tipos aparecem de forma escaneável no card
- Não usa emoji como único significado
- Layout continua bom em tela pequena
- Leitor de tela continua entendendo a informação

**Labels sugeridas:** `ux`, `frontend`, `good first issue`

## 16. Criar guia de como escolher uma issue

**Contexto:** Nem toda issue aberta é boa para começar. Um guia curto pode
ensinar a olhar tamanho, clareza, atividade recente e resposta do mantenedor.

**Critérios de aceite:**

- Novo documento em `docs/` ou seção no README
- Checklist prático de escolha
- Exemplos de sinais bons e sinais de alerta
- Sem difamar projeto nenhum

**Labels sugeridas:** `documentation`, `content`, `good first issue`

## 17. Adicionar busca por sinônimos comuns

**Contexto:** Quem busca “doc” talvez queira “documentação”; quem busca “front”
talvez queira “frontend”. Sinônimos simples melhoram a descoberta.

**Critérios de aceite:**

- Mapa pequeno e explícito de sinônimos em `src/filter.js`
- Testes cobrem pelo menos três sinônimos
- Busca normal continua funcionando

**Labels sugeridas:** `enhancement`, `tests`

## 18. Melhorar estado vazio com sugestões clicáveis

**Contexto:** Quando nenhum projeto aparece, a pessoa pode desistir. Sugestões
como “Python”, “documentação” e “dados” ajudam a continuar.

**Critérios de aceite:**

- Estado vazio mostra sugestões clicáveis
- Clicar aplica a busca ou filtro correspondente
- Botão de limpar continua existindo
- Acessível por teclado

**Labels sugeridas:** `ux`, `frontend`, `good first issue`

## 19. Adicionar favicon simples

**Contexto:** Um favicon ajuda a reconhecer a aba e dá acabamento ao site, sem
precisar de imagem pesada.

**Critérios de aceite:**

- Favicon leve em SVG ou PNG pequeno
- Referenciado no `index.html`
- Não usa logo de terceiros
- Funciona servido como arquivo estático

**Labels sugeridas:** `frontend`, `good first issue`, `design`

## 20. Criar imagem social simples para compartilhamento

**Contexto:** Ao compartilhar o link, uma imagem com nome e descrição ajuda a
pessoa a entender do que se trata antes de clicar.

**Critérios de aceite:**

- Meta tags Open Graph básicas no `index.html`
- Imagem leve, com texto legível
- Descrição honesta, sem número inventado
- Não quebra o carregamento da página

**Labels sugeridas:** `frontend`, `design`, `documentation`

## 21. Documentar como sugerir um projeto novo

**Contexto:** Hoje o CONTRIBUTING explica, mas um passo a passo curto com
exemplo de objeto pode facilitar PRs de curadoria.

**Critérios de aceite:**

- Exemplo completo de entrada em `src/projects.js`
- Lista do que conferir antes de sugerir
- Exemplo de descrição boa e descrição ruim
- Linkado a partir do README ou CONTRIBUTING

**Labels sugeridas:** `documentation`, `good first issue`

## 22. Adicionar filtro “só projetos para iniciante” rápido

**Contexto:** O filtro de nível já existe, mas um atalho visível pode ajudar
quem quer começar agora sem pensar muito.

**Critérios de aceite:**

- Botão ou checkbox claro perto dos filtros
- Sincroniza com o select de nível
- Limpar filtros desmarca o atalho
- Estado anunciado para leitor de tela quando mudar

**Labels sugeridas:** `ux`, `accessibility`, `frontend`

## 23. Revisar contraste das tags e textos secundários

**Contexto:** Texto cinza e tags claras podem ficar difíceis de ler em celular
com brilho baixo.

**Critérios de aceite:**

- Contraste conferido com ferramenta ou cálculo descrito no PR
- Ajustes mínimos no CSS
- Visual continua leve e consistente
- Foco visível não piora

**Labels sugeridas:** `accessibility`, `design`, `good first issue`

## 24. Adicionar seção de perguntas frequentes

**Contexto:** Dúvidas repetidas: “preciso saber Git?”, “posso contribuir só com
documentação?”, “e se ninguém responder minha issue?”.

**Critérios de aceite:**

- Pelo menos cinco perguntas reais de iniciantes
- Respostas curtas e honestas
- Sem prometer aceitação de PR
- Link para CONTRIBUTING quando fizer sentido

**Labels sugeridas:** `documentation`, `content`, `good first issue`

## 25. Criar checklist de qualidade para novos projetos da lista

**Contexto:** Para a lista continuar confiável, quem mantém precisa de um
critério claro de entrada e remoção de projetos.

**Critérios de aceite:**

- Checklist em `docs/` ou no CONTRIBUTING
- Critérios: público, contribuição aberta, descrição verificável, nível honesto
- Critério de remoção quando link quebra ou projeto arquiva
- Sem exigir métrica de popularidade

**Labels sugeridas:** `documentation`, `maintenance`, `help wanted`

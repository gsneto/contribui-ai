# Como contribuir

Obrigado por querer ajudar o Contribui Aí. A regra principal é simples:
contribuição precisa ser real e útil para quem usa o site.

## Antes de começar

1. Procure uma issue aberta, de preferência com `good first issue`.
2. Comente na issue dizendo que quer tentar e qual caminho pretende seguir.
3. Se a mudança for grande, espere retorno antes de investir muitas horas.

## Primeira contribuição pelo navegador

Se você nunca fez um PR, comece pelo guia
[Seu primeiro PR pelo navegador](docs/primeiro-pr-pelo-navegador.md):
dá para adicionar um projeto à lista editando pelo GitHub, sem instalar
nada. Dúvidas são bem-vindas nas
[Discussions](https://github.com/gsneto/contribui-ai/discussions).

## Rodando localmente

```bash
npm start
```

Abra `http://localhost:8000`.

Para rodar os testes:

```bash
npm test
```

## Abrindo um pull request

- Faça fork do repositório.
- Crie uma branch com nome claro, por exemplo `feat/filtro-por-area`.
- Faça mudanças pequenas e focadas em uma issue.
- Rode `npm test` antes de enviar.
- No PR, explique o que mudou, por que mudou e como você testou.
- Se mexeu na interface, conte como ficou no celular e no desktop.

## O que é uma boa contribuição

- Corrigir bug com passo a passo para reproduzir
- Melhorar acessibilidade: foco visível, labels, contraste, navegação por teclado
- Adicionar projeto brasileiro relevante com descrição honesta
- Melhorar busca, filtros ou estado vazio
- Escrever ou corrigir documentação em PT-BR claro
- Adicionar teste para comportamento que já existe ou que você criou
- Traduzir ou revisar texto sem mudar o sentido

## O que evitar

- PR vazio ou só com troca de espaço/comentário sem propósito
- Adicionar link de autopromoção sem relação com o projeto
- Inventar métrica de projeto listado
- Copiar texto de outro lugar sem crédito ou licença compatível
- Mudar muitos arquivos sem explicar o motivo

## Adicionando projetos à lista

Edite `src/projects.js`. Confira:

- o repositório existe e é público
- o projeto aceita contribuições públicas
- a descrição está correta e curta
- o nível indicado combina com a dificuldade real
- as labels de issue fazem sentido para aquele repositório

Se não tiver certeza, abra uma issue com o template "Sugerir projeto
brasileiro" antes do PR. Os testes (`npm test`) validam o formato dos
dados e rodam automaticamente em todo PR.

## Revisão

Quem mantém o projeto pode pedir ajustes. Isso é normal e faz parte do
aprendizado. Responda com calma, ajuste o que fizer sentido e explique se
discordar de alguma sugestão.

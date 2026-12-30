# Seu primeiro PR pelo navegador (sem instalar nada)

Quer adicionar um projeto brasileiro à lista, mas nunca fez um pull request
(PR) e não tem Git instalado? Dá para fazer tudo pelo navegador, inclusive
pelo celular. Leva uns 10 minutos e é uma contribuição de verdade: o projeto
que você indicar pode ser a primeira issue de outra pessoa.

Se travar em qualquer passo, pergunta nas
[Discussions do projeto](https://github.com/gsneto/contribui-ai/discussions).
Ninguém nasce sabendo, e dúvida de iniciante é bem-vinda.

## Antes de começar, confira o projeto

O projeto que você vai indicar precisa:

- ser público no GitHub e aceitar contribuições de fora;
- ter atividade recente (commits ou respostas nos últimos meses);
- ter issues reais abertas, de preferência com `good first issue` ou
  `help wanted`;
- não estar arquivado.

Se não tiver certeza, abre uma issue usando o template
"Sugerir projeto brasileiro" e a gente avalia junto.

## Passo a passo

1. **Crie uma conta no GitHub**, se ainda não tiver, em
   [github.com/signup](https://github.com/signup).
2. Abra o arquivo da lista:
   [`src/projects.js`](https://github.com/gsneto/contribui-ai/blob/main/src/projects.js)
3. Clique no **ícone de lápis** ("Edit this file"), no canto superior direito
   do arquivo. O GitHub vai avisar que você não tem permissão de escrita e
   vai criar um **fork** (uma cópia do projeto na sua conta) automaticamente.
   Aceite.
4. No editor, copie um bloco de projeto existente inteiro, cole no fim da
   lista (antes do `];` final) e troque os valores pelos do seu projeto.
   Não esqueça a vírgula depois do bloco anterior e depois do seu bloco.
5. Clique em **"Commit changes..."**, escreva uma mensagem curta, por
   exemplo `Adiciona projeto NomeDoProjeto à lista`, e confirme. Isso cria
   uma branch na sua cópia.
6. O GitHub vai mostrar um aviso para abrir o pull request. Clique em
   **"Compare & pull request"**, conte em 2 ou 3 linhas por que o projeto é
   bom para iniciantes e clique em **"Create pull request"**.

Pronto: seu PR está aberto.

## Exemplo completo de projeto

```js
{
  id: "nome-do-projeto",
  name: "Nome do Projeto",
  repo: "dono/repositorio",
  description:
    "Descrição curta e honesta do que o projeto faz, em uma ou duas frases.",
  languages: ["Python"],
  level: "iniciante",
  areas: ["dados", "documentação"],
  contributionTypes: ["código", "testes", "documentação"],
  labels: ["good first issue", "help wanted"],
  note: "Uma dica prática para quem for contribuir pela primeira vez.",
},
```

Regras dos campos:

- `id`: único, só letras minúsculas, números e hífen (ex.: `meu-projeto`);
- `repo`: formato `dono/repositorio`, igual ao endereço do GitHub;
- `level`: exatamente `iniciante`, `intermediário` ou `avançado`;
- `languages`, `areas`, `contributionTypes` e `labels`: listas com pelo
  menos um item, entre colchetes e com aspas;
- descrição honesta: nada de número de stars, downloads ou promessa que o
  projeto não cumpre.

## Checklist antes de enviar

- [ ] O repositório existe, é público e não está arquivado
- [ ] O projeto tem issues abertas para iniciantes ou aceita contribuição
- [ ] Copiei o bloco inteiro e troquei todos os campos
- [ ] As vírgulas entre os blocos estão no lugar
- [ ] A descrição é curta, verdadeira e sem métrica inventada
- [ ] No PR, expliquei por que o projeto é bom para quem está começando

## O que acontece depois

1. **Testes automáticos** rodam no seu PR e conferem se os dados estão no
   formato certo. Se algum teste falhar, o GitHub mostra qual campo está
   errado; é só editar de novo pelo navegador que o PR atualiza sozinho.
2. **Revisão:** quem mantém o projeto lê, pode agradecer, pedir um ajuste
   pequeno ou fazer uma pergunta. Pedido de ajuste é normal e faz parte do
   aprendizado, não é rejeição.
3. **Merge:** estando tudo certo, seu PR entra na lista e o projeto aparece
   no site. Parabéns, essa foi uma contribuição real.

Se o projeto não entrar, a gente explica o motivo com respeito. Às vezes é
só porque ele está sem issues abertas no momento, e dá para tentar de novo
depois.

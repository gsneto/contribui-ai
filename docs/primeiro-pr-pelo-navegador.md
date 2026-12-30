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
   [github.com/signup](https://github.com/signup), e **confirme seu e-mail**
   pelo link que o GitHub envia. Sem e-mail confirmado, ele não deixa abrir
   PR. Depois, **faça login** no navegador do celular antes de continuar —
   se pular isso, você vai cair na tela de login no meio do caminho e pode
   perder o que já digitou.
2. Abra o arquivo da lista:
   [`src/projects.js`](https://github.com/gsneto/contribui-ai/blob/main/src/projects.js)
   No celular o código aparece com rolagem lateral; é normal, você não
   precisa ler tudo.
3. Toque no **ícone de lápis** ("Edit this file"), no topo do arquivo. Se
   não enxergar o lápis, toque nos **três pontinhos (…)** no canto superior
   direito do arquivo e escolha **"Edit this file"** no menu.
4. O GitHub vai avisar que você não tem permissão de escrita e oferecer
   criar um **fork** (uma cópia do projeto na sua conta). Toque em
   **"Fork this repository"** (ou "Fork") e aguarde alguns segundos: ele
   abre o editor já na sua cópia. Isso é esperado, não é erro.
5. No editor, **não tente selecionar um bloco existente com o dedo** — no
   celular isso é o passo que mais trava. Em vez disso, copie o
   [exemplo completo](#exemplo-completo-de-projeto) desta página (toque e
   segure para selecionar, ou use o botão de copiar do bloco), volte ao
   editor, toque no fim do arquivo, **antes do `];` final**, e cole.
   Depois troque os valores pelos do seu projeto, um campo por vez.
   Confira a vírgula depois do bloco anterior e depois do seu bloco.
   Dica: desligue a correção automática do teclado se ela trocar as aspas
   retas (`"`) por aspas curvas (“ ”) — o teste reprova aspas curvas.
   Virar o celular de lado (paisagem) também ajuda a enxergar o editor.
6. Toque em **"Commit changes..."** (no topo do editor; se não aparecer,
   role até o fim da página). Escreva uma mensagem curta, por exemplo
   `Adiciona projeto NomeDoProjeto à lista`, e confirme em
   **"Propose changes"**. Isso cria uma branch na sua cópia — nada muda no
   projeto original ainda.
7. O GitHub mostra a tela de abrir o pull request. Se ela não aparecer,
   volte à página do seu fork e toque no aviso **"Compare & pull request"**
   (ou em **"Contribute" > "Open pull request"**). Conte em 2 ou 3 linhas
   por que o projeto é bom para iniciantes, confira na aba **"Files
   changed"** se só o `src/projects.js` mudou, e toque em
   **"Create pull request"**.

Pronto: seu PR está aberto. Você recebe e-mail quando alguém comentar ou
quando os testes terminarem.

### Se travar

- **Não acho o lápis:** três pontinhos (…) no topo do arquivo >
  "Edit this file". Se nem assim, confira se você está logado — deslogado,
  o GitHub esconde a opção de editar.
- **O editor não abre ou fica em branco:** recarregue a página uma vez. Se
  continuar, feche outras abas pesadas; o editor do GitHub é pesado para
  celular fraco.
- **Colei e quebrou a formatação:** use o desfazer do teclado ou apague só
  o bloco que você colou e cole de novo. Não apague blocos de outros
  projetos.
- **Teste vermelho no PR:** toque no ❌ e depois em "Details" para ver qual
  campo está errado (quase sempre é vírgula, aspas curvas ou `level` escrito
  diferente). Edite o arquivo de novo pelo lápis **na branch do seu PR**
  que ele atualiza sozinho — não precisa fechar e abrir outro PR.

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
- [ ] As vírgulas entre os blocos estão no lugar e as aspas são retas (`"`)
- [ ] Na aba "Files changed" do PR, só o `src/projects.js` mudou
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

# Landing Page Cafeteria

Landing page estática criada como **projeto de estudo de front-end**. A página
foi inspirada visualmente em uma cafeteria conhecida, mas **não é um site
oficial, não vende produtos e não possui afiliação, patrocínio ou endosso da
marca retratada nas imagens**.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, sem framework
- JavaScript puro, sem dependências externas
- GitHub Actions para checagens automatizadas

## Funcionalidades

- Troca da imagem principal ao selecionar uma das três opções.
- Atualização da cor de destaque conforme a opção escolhida.
- Botões reais com estado `aria-pressed` e anúncio da seleção para tecnologias
  assistivas.
- Navegação por teclado com `Tab`, `Enter`, `Espaço`, setas, `Home` e `End`.
- Foco visível, link para pular ao conteúdo e suporte a
  `prefers-reduced-motion`.
- Layout adaptável para desktop, tablet e celular.
- Nenhum script de chatbot, fonte externa ou outra dependência de terceiros é
  carregado pela página.

## Como abrir localmente

Não é necessário instalar dependências.

Opção simples: abra o arquivo `index.html` no navegador.

Para simular melhor um servidor web, execute na raiz do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador. Encerre o servidor com
`Ctrl+C`.

## Checagens

Com Node.js instalado, execute:

```bash
node --check script.js
node scripts/check.mjs
```

A segunda checagem confirma os arquivos obrigatórios, valida referências
locais do HTML, do CSS e dos atributos `data-image` e impede o retorno de
scripts ou estilos externos ao `index.html`.

A mesma validação roda no GitHub Actions por meio de
`.github/workflows/ci.yml` em pushes e pull requests.

## Estrutura

```text
.
├── .github/workflows/ci.yml
├── imagens/
│   ├── fundo.jpg
│   ├── img1.png
│   ├── img2.png
│   ├── img3.png
│   ├── logo.png
│   ├── thumb1.png
│   ├── thumb2.png
│   └── thumb3.png
├── scripts/check.mjs
├── index.html
├── script.js
└── styles.css
```

## Publicação futura no GitHub Pages

Este repositório ainda não deve ser tratado como publicado apenas por conter
esta documentação. Para publicar depois da revisão:

1. Envie as alterações para o repositório escolhido no GitHub.
2. Abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch principal e a pasta `/(root)`.
5. Salve e aguarde o GitHub informar o endereço publicado.
6. Só então adicione esse endereço real à descrição/homepage do repositório e
   a este README.

## Assets e licença

As imagens e a marca retratada pertencem aos respectivos titulares. Por isso,
este projeto **não adiciona uma licença aberta sobre os assets ou sobre a
marca de terceiros**. O objetivo é demonstrar estudo de HTML, CSS,
JavaScript e acessibilidade, não redistribuir material comercial.

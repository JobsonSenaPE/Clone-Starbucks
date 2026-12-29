"use strict";

const imagemCopo = document.querySelector(".imagem-copo");
const descricaoSelecionada = document.querySelector("#descricao-selecionada");
const statusSelecao = document.querySelector(".status-selecao");
const botoes = Array.from(document.querySelectorAll(".botao-menu"));

function selecionarOpcao(botao, anunciar = true) {
  const imagem = botao.dataset.image;
  const cor = botao.dataset.color;
  const nome = botao.dataset.name;
  const textoAlternativo = botao.dataset.alt;

  if (!imagem || !cor || !nome || !textoAlternativo || !imagemCopo) {
    return;
  }

  imagemCopo.src = imagem;
  imagemCopo.alt = textoAlternativo;
  document.documentElement.style.setProperty("--cor-destaque", cor);

  botoes.forEach((item) => {
    const selecionado = item === botao;
    item.classList.toggle("is-selected", selecionado);
    item.setAttribute("aria-pressed", String(selecionado));
  });

  if (descricaoSelecionada) {
    descricaoSelecionada.textContent = `Opção selecionada: ${nome}.`;
  }

  if (anunciar && statusSelecao) {
    statusSelecao.textContent = `${nome} selecionado.`;
  }
}

botoes.forEach((botao, indice) => {
  const imagem = botao.dataset.image;

  if (imagem) {
    const preCarregamento = new Image();
    preCarregamento.src = imagem;
  }

  botao.addEventListener("click", () => selecionarOpcao(botao));

  botao.addEventListener("keydown", (evento) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(evento.key)) {
      return;
    }

    evento.preventDefault();

    let proximoIndice = indice;
    if (evento.key === "ArrowLeft") {
      proximoIndice = (indice - 1 + botoes.length) % botoes.length;
    } else if (evento.key === "ArrowRight") {
      proximoIndice = (indice + 1) % botoes.length;
    } else if (evento.key === "Home") {
      proximoIndice = 0;
    } else if (evento.key === "End") {
      proximoIndice = botoes.length - 1;
    }

    botoes[proximoIndice].focus();
    selecionarOpcao(botoes[proximoIndice]);
  });
});

const opcaoInicial = botoes.find((botao) => botao.getAttribute("aria-pressed") === "true") || botoes[0];
if (opcaoInicial) {
  selecionarOpcao(opcaoInicial, false);
}

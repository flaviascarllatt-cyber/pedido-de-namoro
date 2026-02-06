let paginaAtual = 0;

const paginas = [
  {
    titulo: "Tudo começou na escola...",
    texto: "Um lugar comum, mas onde encontrei alguém especial ❤️",
    chave: "escola"
  },
  {
    titulo: "Um apelido só nosso",
    texto: "Como você me chama com tanto carinho?",
    chave: "mor"
  },
  {
    titulo: "O que eu sinto por você",
    texto: "Um sentimento que cresce a cada dia...",
    chave: "amor"
  },
  {
    titulo: "Karol...",
    texto: "Desde 22 de maio de 2025, meu coração é seu.\n\nQuer namorar comigo?",
    chave: ""
  }
];

function carregarPagina() {
  document.getElementById("titulo").innerText = paginas[paginaAtual].titulo;
  document.getElementById("texto").innerText = paginas[paginaAtual].texto;

  document.getElementById("resposta").style.display =
    paginas[paginaAtual].chave ? "block" : "none";
}

function verificar() {
  const valor = document.getElementById("resposta").value.toLowerCase();

  if (valor === paginas[paginaAtual].chave) {
    paginaAtual++;
    document.getElementById("resposta").value = "";
    carregarPagina();
  } else {
    alert("Tenta de novo, amor ❤️");
  }
}

carregarPagina();

/* corações */
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 300);

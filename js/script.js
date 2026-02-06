let paginaAtual = 0;

const paginas = [
  {
    titulo: "Tudo começou na escola ❤️",
    texto: "Um lugar simples, mas onde encontrei você.",
    chave: "escola"
  },
  {
    titulo: "Um apelido só nosso",
    texto: "Uma palavra pequena, mas cheia de amor.",
    chave: "mor"
  },
  {
    titulo: "O que eu sinto por você",
    texto: "Um sentimento verdadeiro e infinito.",
    chave: "amor"
  },
  {
    titulo: "",
    texto: "",
    chave: null
  }
];

function carregarPagina() {
  document.getElementById("titulo").innerText = paginas[paginaAtual].titulo;
  document.getElementById("texto").innerText = paginas[paginaAtual].texto;

  document.getElementById("resposta").style.display =
    paginas[paginaAtual].chave ? "block" : "none";
}

function verificar() {
  const valor = document.getElementById("resposta").value.toLowerCase().trim();

  if (valor === paginas[paginaAtual].chave) {
    paginaAtual++;
    document.getElementById("resposta").value = "";
    
    // Se chegou na última página, mostra a página final
    if (paginaAtual === 3) {
      mostrarPaginaFinal();
    } else {
      carregarPagina();
    }
  } else {
    alert("Tenta de novo, amor ❤️");
  }
}

function mostrarPaginaFinal() {
  // Redireciona para a página final
  window.location.href = "pagina-final.html";
}

carregarPagina();

function playMusic() {
  const audio = document.getElementById("music");
  audio.play();
}

function stopMusic() {
  const audio = document.getElementById("music");
  audio.pause();
  audio.currentTime = 0;
}

function yesAnimation() {
  const container = document.querySelector(".container");
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.fontSize = "30px";
    heart.style.animation = "explode 1.5s forwards";
    heart.style.setProperty("--x", (Math.random() - 0.5) * 400 + "px");
    heart.style.setProperty("--y", (Math.random() - 0.5) * 400 + "px");
    document.querySelector(".explosion").appendChild(heart);
  }
  alert("Você é o amor da minha vida, Karol! ❤️");
}

function sendWhatsApp() {
  const texto = encodeURIComponent("Karol, eu te amo! ❤️");
  window.open(`https://wa.me/?text=${texto}`, "_blank");
}

function respostaSim() {
  criarRosas();
  alert("olha pra tras amor ❤️");
}

function respostaClaro() {
  criarConfete();
  alert("olha pra tras amor ❤️");
}

function criarConfete() {
  const confetes = ["🎉", "🎊", "✨", "🌟", "💫"];
  for (let i = 0; i < 50; i++) {
    const confete = document.createElement("span");
    confete.innerHTML = confetes[Math.floor(Math.random() * confetes.length)];
    confete.style.position = "fixed";
    confete.style.left = Math.random() * 100 + "vw";
    confete.style.top = "-10px";
    confete.style.fontSize = "24px";
    confete.style.animation = "cair 3s linear forwards";
    confete.style.pointerEvents = "none";
    confete.style.zIndex = "1000";
    document.body.appendChild(confete);
    
    setTimeout(() => confete.remove(), 3000);
  }
}

function criarRosas() {
  for (let i = 0; i < 50; i++) {
    const rosa = document.createElement("span");
    rosa.innerHTML = "🌹";
    rosa.style.position = "fixed";
    rosa.style.left = Math.random() * 100 + "vw";
    rosa.style.top = "-10px";
    rosa.style.fontSize = "28px";
    rosa.style.animation = "cair 4s linear forwards";
    rosa.style.pointerEvents = "none";
    rosa.style.zIndex = "1000";
    document.body.appendChild(rosa);
    
    setTimeout(() => rosa.remove(), 4000);
  }
}

// Controlar música com teclas de volume
document.addEventListener("keydown", function(event) {
  // Volume Up
  if (event.key === "VolumeUp" || event.code === "AudioVolumeUp") {
    playMusic();
    event.preventDefault();
  }
  // Volume Down
  if (event.key === "VolumeDown" || event.code === "AudioVolumeDown") {
    stopMusic();
    event.preventDefault();
  }
});

function voltarPrimeira() {
  // Redireciona para a página inicial
  window.location.href = "index.html";
}

// Controle de música da página final
function ativarMusica() {
  const audio = document.getElementById("musicaFinal");
  if (audio) {
    audio.play().catch(err => console.log("Erro ao reproduzir áudio:", err));
  }
}

function desativarMusica() {
  const audio = document.getElementById("musicaFinal");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

// Animação de corações caindo na página final
function iniciarAnimacaoCoracoes() {
  const heartsContainer = document.querySelector(".hearts");
  if (!heartsContainer) return;

  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 300);
}

// Iniciar animação quando a página final carrega
window.addEventListener("load", function() {
  if (document.getElementById("botoesFinal") && !document.getElementById("botoesFinal").classList.contains("hidden")) {
    iniciarAnimacaoCoracoes();
  }
});

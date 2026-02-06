document.addEventListener("DOMContentLoaded", () => {

    /* ===== ANIMAÇÃO DE ENTRADA ===== */
    const elementos = document.querySelectorAll(".card, .coracao, .botao");

    elementos.forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease";

        setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, 200 * index);
    });

    /* ===== EFEITO DE BATIMENTO NO CORAÇÃO ===== */
    const coracao = document.querySelector(".coracao");

    coracao.addEventListener("mouseenter", () => {
        coracao.style.transform = "rotate(-45deg) scale(1.05)";
    });

    coracao.addEventListener("mouseleave", () => {
        coracao.style.transform = "rotate(-45deg) scale(1)";
    });

    /* ===== EFEITO HOVER NOS CARDS ===== */
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.03)";
            card.style.boxShadow = "0 15px 30px rgba(0,0,0,0.15)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
            card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.1)";
        });
    });

    /* ===== BOTÃO COM FEEDBACK ===== */
    const botao = document.querySelector(".botao");

    botao.addEventListener("click", (e) => {
        e.preventDefault();

        botao.innerText = "Carregando...";
        botao.style.pointerEvents = "none";
        botao.style.opacity = "0.8";

        setTimeout(() => {
            // aqui você pode trocar para o link da próxima página
            window.location.href = "enigma.html";
        }, 1200);
    });

});

function quiz() {
    const gabarito = {
        p1: "e",
        p2: "c",
        p3: "a",
        p4: "e",
        p5: "d"
    };

    validarResposta(1, gabarito.p1);
    validarResposta(2, gabarito.p2);
    validarResposta(3, gabarito.p3);
    validarResposta(4, gabarito.p4);

    validarResposta(5, gabarito.p5);

    alert("Avaliação concluída! Confira seus resultados abaixo de cada pergunta.");
}

/**
 * @param {number} numero
 * @param {string} correta
 */

function validarResposta(numero, correta) {
    const input = document.getElementById('res' + numero);
    const display = document.getElementById('display' + numero);
    const respostaUsuario = input.value.trim().toLowerCase();

    if (respostaUsuario === correta) {
        display.innerHTML = "Correto!";
        display.style.color = "green";
    } else {
        display.innerHTML = "Errado. A resposta correta era: " + correta.toUpperCase();
        display.style.color = "red";
    }
}
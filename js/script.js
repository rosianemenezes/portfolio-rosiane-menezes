alert("JavaScript carregado!");

// Seleciona o formulário de contato
const formulario = document.getElementById("formContato");

// Verifica se o formulário existe na página
if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        // Impede o envio do formulário
        evento.preventDefault();

        // Captura os valores dos campos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Verifica se algum campo ficou vazio
        if (nome === "" || email === "" || mensagem === "") {
            alert("Preencha todos os campos.");
            return;
        }

        // Expressão para validar o formato do e-mail
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            alert("Informe um e-mail válido.");
            return;
        }

        // Mensagem de sucesso
        alert("Mensagem enviada com sucesso!");

        // Limpa o formulário
        formulario.reset();

    });

}



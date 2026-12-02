// Pega o formulário e o parágrafo onde aparecem as mensagens
const form = document.getElementById("form-leitura");
const mensagem = document.getElementById("mensagem");

// Mostra a mensagem na página com a cor certa
function mostrar(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

// Trata o envio do formulário sem recarregar a página
form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mostrar("Formulário enviado.", "sucesso");
});

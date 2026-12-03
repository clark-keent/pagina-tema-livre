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

  // Lê os campos sem os espaços das pontas
  const titulo = form.titulo.value.trim();
  const paginas = form.paginas.value.trim();
  const porDia = form.porDia.value.trim();

  // Recusa campos vazios e orienta o usuário
  if (titulo === "") {
    mostrar("Preencha o título do livro.", "erro");
    return;
  }
  if (paginas === "") {
    mostrar("Preencha o total de páginas.", "erro");
    return;
  }
  if (porDia === "") {
    mostrar("Preencha as páginas por dia.", "erro");
    return;
  }

  mostrar("Formulário enviado.", "sucesso");
});

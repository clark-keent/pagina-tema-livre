// Pega o formulário e o parágrafo onde aparecem as mensagens
const form = document.getElementById("form-leitura");
const mensagem = document.getElementById("mensagem");

// Mostra a mensagem na página com a cor certa
function mostrar(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

// Converte o texto do campo em número e confere se é válido
function lerNumero(texto, nomeCampo) {
  if (texto.trim() === "") {
    throw new Error("Preencha o campo " + nomeCampo + ".");
  }
  const numero = Number(texto);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new Error("O campo " + nomeCampo + " deve ser um número inteiro maior que zero.");
  }
  return numero;
}

// Trata o envio do formulário sem recarregar a página
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Qualquer erro lançado aqui dentro vira mensagem na página
  try {
    const titulo = form.titulo.value.trim();
    if (titulo === "") {
      throw new Error("Preencha o título do livro.");
    }

    const paginas = lerNumero(form.paginas.value, "Total de páginas");
    const porDia = lerNumero(form.porDia.value, "Páginas por dia");

    // Não faz sentido ler mais páginas por dia do que o livro tem
    if (porDia > paginas) {
      throw new Error("Páginas por dia não pode ser maior que o total de páginas.");
    }

    // Calcula os dias arredondando para cima
    const dias = Math.ceil(paginas / porDia);
    mostrar("Você termina \"" + titulo + "\" em " + dias + " dia(s).", "sucesso");
  } catch (erro) {
    mostrar(erro.message, "erro");
  }
});

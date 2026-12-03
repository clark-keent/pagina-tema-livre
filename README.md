# Clube de Leitura

Página única sobre um clube de leitura escolar, feita com HTML, CSS e JavaScript.
Tem uma calculadora que diz em quantos dias o aluno termina um livro.

## Como abrir

Abra o arquivo `index.html` no navegador.

## Estrutura

```
index.html      -> conteúdo da página
css/style.css   -> aparência e ajuste para celular
js/script.js    -> validação do formulário e cálculo
img/            -> imagens da página
README.md       -> esta documentação
```

## Formulário

Campos: título do livro, total de páginas e páginas por dia.

Regras de validação:
- Nenhum campo pode ficar vazio.
- Os números devem ser inteiros e maiores que zero.
- Páginas por dia não pode ser maior que o total de páginas.

Resultado: dias = total de páginas ÷ páginas por dia (arredondado para cima).

Os erros são tratados com `try/catch` e a mensagem aparece na própria página.

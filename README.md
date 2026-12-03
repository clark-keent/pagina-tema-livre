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

## Testes realizados

| Título | Páginas | Por dia | Resultado esperado | Resultado obtido |
|---|---|---|---|---|
| (vazio) | (vazio) | (vazio) | Erro: preencha o título | OK |
| Dom Casmurro | (vazio) | 10 | Erro: preencha Total de páginas | OK |
| Dom Casmurro | -5 | 10 | Erro: número inteiro maior que zero | OK |
| Dom Casmurro | 2.5 | 1 | Erro: número inteiro maior que zero | OK |
| Dom Casmurro | 100 | 200 | Erro: por dia maior que o total | OK |
| Dom Casmurro | 256 | 20 | 13 dias | OK |
| Dom Casmurro | 100 | 10 | 10 dias | OK |

Depois de um envio recusado, a página continua funcionando e aceita um novo envio.

## Evidências

- Página no computador: `evidencias/E2-computador.png`
- Página no celular: `evidencias/E3-celular.png`
- Formulário recusando um envio inválido: `evidencias/E4-invalido.png`
- Formulário aceitando um envio válido: `evidencias/E4-valido.png`

## Origem das imagens

As imagens `img/livros.svg` e `img/leitor.svg` são desenhos simples em SVG criados para este projeto.

## Uso de inteligência artificial

Este projeto foi feito com ajuda da ferramenta de inteligência artificial Claude (Anthropic), que gerou o código, as imagens SVG e esta documentação.
Não foi usado código de terceiros.

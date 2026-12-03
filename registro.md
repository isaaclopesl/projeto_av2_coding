# Registro - AV2 Controle de Estoque
Nome: isaac dos dantos lopes
Matrí4cula: 56055217
Curso: Sitemas de informação
## 1. Diagnóstico do erro inicial

O código inicial tentava executar `valor.toFixed(0)` recebendo o texto `"5"`.
O método `toFixed()` é um método de valores do tipo `number`. Como `"5"` é uma
string, essa chamada provoca um erro do tipo `TypeError`.

- Com `typeof valor` quando a entrada é `"5"`, o resultado é `string`.
- Com `typeof valor` quando a entrada é `5`, o resultado é `number`.
- Com a entrada numérica `5`, `toFixed(0)` funciona e retorna `"5"`.

Na primeira execução, o `catch` estava vazio. O erro foi capturado, mas nenhuma
mensagem foi exibida. Por isso, a execução ficou silenciosa: o bloco `catch`
impediu que o erro aparecesse normalmente no terminal e não tinha nenhum
`console.log` ou `console.error` para mostrá-lo.

No arquivo `diagnostico.js`, foi incluído `console.error(erro)` no `catch` e
`console.log(typeof valor)` antes do `return`, conforme a investigação pedida.

## 2. Implementação das funções

Foram criadas as funções `podeAtenderPedido(estoque, pedido)` e
`estoqueAposVenda(estoque, pedido)`.

As duas usam a função auxiliar `dadosValidos(estoque, pedido)`, que retorna
`true` somente quando:
- `estoque` é um número inteiro maior ou igual a zero;
- `pedido` é um número inteiro maior que zero.

Se os argumentos não obedecerem a essas regras, as duas funções retornam
`"Quantidade inválida"`.

### Função podeAtenderPedido

Retorna `true` quando o pedido é menor ou igual ao estoque e `false` quando
o pedido é maior. Ela verifica apenas se existem unidades suficientes para
atender ao pedido; não aplica a regra do estoque mínimo.

### Função estoqueAposVenda

Primeiro valida os argumentos. Se o pedido for maior que o estoque, retorna
`"Estoque insuficiente"`. Caso contrário, calcula `estoque - pedido`.
Depois da nova regra, se o saldo for menor que duas unidades, retorna
`"Estoque mínimo atingido"`. Se o saldo for dois ou mais, retorna o próprio saldo.

## 3. Refatoração

A validação repetida foi extraída para `dadosValidos(estoque, pedido)`.
As duas funções principais chamam essa função auxiliar, evitando duplicação
e mantendo a mesma mensagem `"Quantidade inválida"`.

## 4. Resultado antes e depois da nova regra

| Chamada | Antes da regra | Depois da regra |
|---|---:|---|
| `estoqueAposVenda(5, 4)` | `1` | `"Estoque mínimo atingido"` |
| `estoqueAposVenda(5, 3)` | `2` | `2` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |

O teste de `estoqueAposVenda(5, 4)` demonstra a mudança: antes o saldo era
retornado como `1`; depois, como esse saldo é menor que duas unidades, a função
retorna `"Estoque mínimo atingido"`.

## 5. Testes executados

O arquivo `estoque.js` contém dez testes no total, cobrindo as duas funções:
- atendimento possível;
- pedido maior que o estoque;
- estoque recebido como texto;
- estoque igual ao pedido;
- saldo final de seis unidades;
- saldo de uma unidade;
- saldo de duas unidades;
- pedido decimal;
- caso adicional sugerido pela IA.

### Sugestão adicional da IA

Sugestão: testar `estoqueAposVenda(8, 6)`.

Resultado esperado: `2`, porque `8 - 6 = 2`. Como o saldo é igual ao mínimo
permitido, a função deve retornar o número `2`, e não
`"Estoque mínimo atingido"`.

Evidência usada para avaliar a sugestão: o teste foi incluído e executado em
`estoque.js`. O terminal deve mostrar `Esperado: 2`, `Obtido: 2` e `PASSOU`.

## 6. Como executar

Abra o terminal na pasta em que os arquivos estão salvos e execute:

```bash
node diagnostico.js
node estoque.js
```

O primeiro comando mostra os tipos recebidos e o erro capturado para a entrada
em texto. O segundo executa as funções e apresenta, em cada teste, a entrada,
o resultado esperado, o resultado obtido e se passou.

## 7. Arquivos da entrega

- `diagnostico.js` — investigação do erro inicial.
- `estoque.js` — funções, validação auxiliar e testes executáveis.
- `registro.md` — registro das observações, alterações e conferências.
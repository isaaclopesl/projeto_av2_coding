// estoque.js
// AV2 - Controle de estoque

// ETAPA 2 e 3 - Função auxiliar de validação
function dadosValidos(estoque, pedido) {
    return Number.isInteger(estoque) &&
           estoque >= 0 &&
           Number.isInteger(pedido) &&
           pedido > 0;
}

// Verifica se há unidades suficientes para atender ao pedido.
// Esta função NÃO considera o estoque mínimo de duas unidades.
function podeAtenderPedido(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }

    return pedido <= estoque;
}

// Calcula o estoque após a venda e mantém pelo menos duas unidades.
function estoqueAposVenda(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }

    if (pedido > estoque) {
        return "Estoque insuficiente";
    }

    const saldo = estoque - pedido;

    if (saldo < 2) {
        return "Estoque mínimo atingido";
    }

    return saldo;
}

// ETAPA 5 - Testes
function testar(descricao, funcao, estoque, pedido, esperado) {
    const obtido = funcao(estoque, pedido);
    const passou = obtido === esperado;

    console.log("----------------------------------------");
    console.log("Teste:", descricao);
    console.log("Entrada:", `estoque = ${JSON.stringify(estoque)}, pedido = ${JSON.stringify(pedido)}`);
    console.log("Esperado:", esperado);
    console.log("Obtido:", obtido);
    console.log(passou ? "PASSOU" : "FALHOU");

    return passou;
}

let totalPassou = 0;
let totalTestes = 0;

function executarTeste(...args) {
    totalTestes++;
    if (testar(...args)) {
        totalPassou++;
    }
}

console.log("AV2 - CONTROLE DE ESTOQUE");
console.log("\nTESTES DE podeAtenderPedido");
executarTeste(
    "Há estoque suficiente",
    podeAtenderPedido, 10, 4, true
);
executarTeste(
    "Pedido maior que o estoque",
    podeAtenderPedido, 3, 4, false
);
executarTeste(
    "Entrada inválida: estoque como texto",
    podeAtenderPedido, "10", 4, "Quantidade inválida"
);
executarTeste(
    "Estoque igual ao pedido",
    podeAtenderPedido, 4, 4, true
);

console.log("\nTESTES DE estoqueAposVenda");
executarTeste(
    "Saldo final de seis unidades",
    estoqueAposVenda, 10, 4, 6
);
executarTeste(
    "Pedido maior que o estoque",
    estoqueAposVenda, 3, 4, "Estoque insuficiente"
);
executarTeste(
    "Saldo de uma unidade: regra do mínimo",
    estoqueAposVenda, 5, 4, "Estoque mínimo atingido"
);
executarTeste(
    "Saldo de duas unidades",
    estoqueAposVenda, 5, 3, 2
);
executarTeste(
    "Entrada inválida: pedido decimal",
    estoqueAposVenda, 10, 2.5, "Quantidade inválida"
);

// Caso adicional sugerido pela IA:
// Com estoque 8 e pedido 6, o saldo é 2; portanto, deve retornar 2.
executarTeste(
    "Caso adicional: estoque 8 e pedido 6",
    estoqueAposVenda, 8, 6, 2
);

console.log("\nRESUMO");
console.log(`Testes aprovados: ${totalPassou}/${totalTestes}`);
console.log(totalPassou === totalTestes ? "TODOS OS TESTES PASSARAM" : "HÁ TESTES QUE PRECISAM SER CORRIGIDOS");
// diagnostico.js
// Etapa 1 - Diagnóstico do erro inicial

function exibirNumero(valor) {
    console.log("Tipo recebido:", typeof valor);
    return valor.toFixed(0);
}

try {
    console.log('Resultado com texto "5":', exibirNumero("5"));
} catch (erro) {
    console.error("Erro ao receber texto:", erro);
}

try {
    console.log("Resultado com número 5:", exibirNumero(5));
} catch (erro) {
    console.error("Erro ao receber número:", erro);
}
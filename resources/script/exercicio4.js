class ErroSaque extends Error {
    constructor(tipo, msg) {
        super(msg);
        this.name = tipo;
    }
}

function sacar(saldo, valor) {
    if (valor <= 0) throw new ErroSaque("ValorIvalido", "O valor deve ser positivo.");
    if (valor > saldo) throw new ErroSaque("SaldoInsuficiente", "Saldo insuficiente.");
    return `Saque Realizado!Novo saldo: R$ ${saldo - valor}`;
}
try {
    console.log(sacar(500, 600));
}
catch (erro) {
    console.error(`${erro.name}: ${erro.message}`);
}
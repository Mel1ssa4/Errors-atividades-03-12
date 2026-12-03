function verificarIdade(idade){
    if (idade < 18) {
        throw new Error("Acesso negado: menor de idade.");
    }
    return "Maior de idade";
}
try {
  const resultado = verificarIdade(19); 
  console.log(resultado);
} 
catch (erro) {
  console.error("Erro capturado:", erro.message);
}
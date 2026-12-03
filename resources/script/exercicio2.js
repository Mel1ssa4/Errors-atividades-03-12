function dividir(num1,num2) {
    if (num2 === 0) {
        throw new Error("Não é possivel dividir por 0.");
    }
    return num1 / num2;
}

try {
   const resultado = dividir(5, 2);
   console.log("Rresultado:", resultado);
}
catch (erro){
   console.error("Erro capturado:", erro.message);
}
function fazerLogin (usuario, senha) {
    if (!usuario || usuario.trim() === "") {
        throw new Error("O campo de usuario não pode está vazio.");
    }

    if (senha.length < 6) {
        throw new Error("A senha dever pelo menos 6 caracteres.");
    }
    return "Login realizado";
}
try {
    const resultado = fazerLogin("admin, 12345");
    console.log(resultado);
}
catch (erro) {
    console.error("Erro no login:", erro.message);
}
finally {
    console.log("Login realizado.");
}
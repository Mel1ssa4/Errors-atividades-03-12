function cadastrarUsuario(nome, email, senha) {
  if (!nome || nome.trim() === "") {
    throw new Error("O nome não pode estar vazio.");
  }

  if (!email.includes("@")) {
    throw new Error("O e-mail deve conter @.");
  }

  if (senha.length < 8) {
    throw new Error("A senha precisa ter pelo menos 8 caracteres.");
  }

  return `Usuário ${nome} cadastrado com sucesso!`;
}

function testarCadastro(nome, email, senha) {
  try {
    const resultado = cadastrarUsuario(nome, email, senha);
    console.log(resultado);
  } catch (erro) {
    console.error("Erro no cadastro:", erro.message);
  } finally {
    console.log("Processo de cadastro finalizado.\n---");
  }
}
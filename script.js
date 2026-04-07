function toggleMenu() {
  let menu = document.getElementById("menu");

  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

function mostrarMensagem(texto) {
  alert(texto);
}

function mudarNome() {
  let novoNome = document.getElementById("inputNome").value;

  if (novoNome === "") {
    mostrarMensagem("Digite um nome válido!");
    return;
  }

  document.getElementById("nome").innerText = novoNome;
  mostrarMensagem("Nome alterado!");
}

function mudarCor() {
  let novaCor = document.getElementById("inputCor").value;

  document.getElementById("foto").style.backgroundColor = novaCor;
  mostrarMensagem("Cor alterada!");
}

function mudarDescricao() {
  let novaDesc = document.getElementById("inputDescricao").value;

  if (novaDesc === "") {
    mostrarMensagem("Digite uma descrição válida!");
    return;
  }

  document.getElementById("descricao").innerText = novaDesc;
  mostrarMensagem("Descrição alterada!");
}
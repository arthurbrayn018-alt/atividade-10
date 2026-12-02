function mostrarSenha(id, botao) {
    var campo = document.getElementById(id);
    if (campo.type == "password") {
        campo.type = "text";
        botao.innerHTML = "Ocultar";
    } else {
        campo.type = "password";
        botao.innerHTML = "Mostrar";
    }
}
function mostrarPessoas() {
    var lista = document.getElementById("lista");
    var cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    lista.innerHTML = "";
    for (var i = 0; i < cadastros.length; i++) {
        var item = document.createElement("li");
        item.innerHTML = cadastros[i].nome + " - " + cadastros[i].email;
        lista.appendChild(item);
    }
}
var formulario = document.getElementById("formulario");
formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;
    var confirmar = document.getElementById("confirmar").value;
    var mensagem = document.getElementById("mensagem");
    if (nome == "" || email == "" || senha == "" || confirmar == "") {
        mensagem.innerHTML = "Preencha todos os campos!";
        mensagem.style.color = "red";
    } else if (senha.length < 8) {
        mensagem.innerHTML = "A senha precisa ter pelo menos 8 caracteres.";
        mensagem.style.color = "red";
    } else if (senha != confirmar) {
        mensagem.innerHTML = "As senhas não são iguais!";
        mensagem.style.color = "red";
    } else {
        var cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
        var existe = false;
        for (var i = 0; i < cadastros.length; i++) {
            if (cadastros[i].email.toLowerCase() == email.toLowerCase()) {
                existe = true;
            }
        }
        if (existe == true) {
            mensagem.innerHTML = "Este e-mail já está cadastrado!";
            mensagem.style.color = "red";
        } else {
            cadastros.push({
                nome: nome,
                email: email
            });
            localStorage.setItem("cadastros", JSON.stringify(cadastros));
            mensagem.innerHTML = "Cadastro realizado com sucesso!";
            mensagem.style.color = "green";
            formulario.reset();
            mostrarPessoas();
        }
    }
});
mostrarPessoas();
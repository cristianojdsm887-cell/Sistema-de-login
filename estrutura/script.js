//elementos do cadastro
const cadastroUser = document.getElementById("CadastrologinUser");
const cadastroPassaword = document.getElementById("CadastrologinPassWord");
const btnCadastro = document.getElementById("btnCadastro");
const cadastroFeedback = document.getElementById("cadastroFeedback");

//variaveis para salvar o cadastro
let usuarioCadastro = "";
let senhaCadastrada = "";

//Evento de clique no botao cadastrar
btnCadastro.addEventListener("click", () => {
    //ler valores
    const usuario = cadastroUser.value;
    const senha = cadastroPassaword.value;
    
    //verificar campos vazios
    if (usuario === "" || senha === "") {
        cadastroFeedback.textContent = "Prencha as barras de cadastro❌";
        return;
    }

    //salvar cadastro
    usuarioCadastro = usuario;
    senhaCadastrada = senha;

    //feedback de sucesso
    cadastroFeedback.textContent = "Cadastro Realizado ✅";

    //limpar campos
    cadastroUser.value = "";
    cadastroPassaword.value = "";
});

//elemntos de login
const loginUser = document.getElementById("loginUser");
const loginPassword = document.getElementById("loginPassWord");
const btnlogin = document.getElementById("btnLogin");
const loginFeedback = document.getElementById("loginFeedback");

//telas de login
const telaParabens = document.getElementById("telaParabens");

//evento click no botão login 
btnlogin.addEventListener("click", () => {
    //ler valor 
    const usuario = loginUser.value.trim();
    const senha = loginPassword.value.trim();

    // verificar campos vazios 
    if (usuario === "" || senha === "") {
        loginFeedback.textContent = "Prencha as barras de login❌";
        return;
    }

    // verificar se existe cadastro
    if (usuarioCadastro === "" || senhaCadastrada === "") {
        loginFeedback.textContent = "Usuario não encontrado❌";
        return;
    }

    //comparar dados 
    if (usuario !== usuarioCadastro || senha !== senhaCadastrada) {
        loginFeedback.textContent = "Usuario ou senha incorretos❌";
        return;
    }

    //sucesso ir para tela parabens 
    loginFeedback.textContent = "";

    //esconder login e cadastro
    document.querySelectorAll("section")[0].style.display = "none";
    document.querySelectorAll("section")[1].style.display = "none";

    //mostrar tela Parabens
    telaParabens.style.display = "flex";
});


const btnSair = document.getElementById("btnSair");

btnSair.addEventListener("click", () => {

    // mostrar login e cadastro
    document.querySelectorAll("section")[0].style.display = "flex";
    document.querySelectorAll("section")[1].style.display = "flex";

    // esconder parabéns
    telaParabens.style.display = "none";

    // limpar login
    loginUser.value = "";
    loginPassword.value = "";
});




let funcionarios = [
    {
        id: 1,
        nome: "Arthur Gregório",
        cargo: "Desenvolvedor Full Stack"
    },
    {
        id: 2,
        nome: "João Silva",
        cargo: "Back-End"
    },
    {
        id: 3,
        nome: "Maria Souza",
        cargo: "Front-End"
    }
];

let editandoId = null;

const nomeInput = document.getElementById("nomeFuncionario");
const cargoInput = document.getElementById("cargoFuncionario");
const btnCadastrar = document.getElementById("btnCadastrar");
const tabela = document.getElementById("tabelaFuncionarios");

function renderizarTabela() {

    tabela.innerHTML = "";

    for (let i = 0; i < funcionarios.length; i++) {

        let funcionario = funcionarios[i];

        let linha = document.createElement("tr");

        linha.innerHTML =
            "<td>" + funcionario.id + "</td>" +
            "<td>" + funcionario.nome + "</td>" +
            "<td>" + funcionario.cargo + "</td>" +
            "<td>" +
            "<button class='btn-edit' onclick='editarFuncionario(" + funcionario.id + ")'>Editar</button> " +
            "<button class='btn-delete' onclick='excluirFuncionario(" + funcionario.id + ")'>Excluir</button>" +
            "</td>";

        tabela.appendChild(linha);
    }
}

btnCadastrar.addEventListener("click", function () {

    let nome = nomeInput.value.trim();
    let cargo = cargoInput.value.trim();

    if (nome === "" || cargo === "") {
        alert("Preencha todos os campos.");
        return;
    }

    if (editandoId !== null) {

        let funcionario = funcionarios.find(function (f) {
            return f.id === editandoId;
        });

        funcionario.nome = nome;
        funcionario.cargo = cargo;

        editandoId = null;

        btnCadastrar.innerHTML = "Cadastrar Funcionário";

    } else {

        funcionarios.push({
            id: funcionarios.length + 1,
            nome: nome,
            cargo: cargo
        });
    }

    nomeInput.value = "";
    cargoInput.value = "";

    renderizarTabela();
});

function editarFuncionario(id) {

    let funcionario = funcionarios.find(function (f) {
        return f.id === id;
    });

    if (!funcionario) {
        return;
    }

    nomeInput.value = funcionario.nome;
    cargoInput.value = funcionario.cargo;

    editandoId = id;

    btnCadastrar.innerHTML = "Salvar Alterações";
}

function excluirFuncionario(id) {

    if (!confirm("Deseja excluir este funcionário?")) {
        return;
    }

    funcionarios = funcionarios.filter(function (funcionario) {
        return funcionario.id !== id;
    });

    renderizarTabela();
}

window.editarFuncionario = editarFuncionario;
window.excluirFuncionario = excluirFuncionario;

renderizarTabela();

console.log("funcionario.js carregado");
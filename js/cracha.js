let crachas = [
    {
        id: 1,
        numero: "000001",
        validade: "2027-01-01",
        funcionario: "Arthur Gregório"
    },
    {
        id: 2,
        numero: "000002",
        validade: "2028-08-15",
        funcionario: "Maria Silva"
    }
];

let editandoId = null;

const numeroInput = document.getElementById("numeroCracha");
const validadeInput = document.getElementById("dataValidade");
const funcionarioInput = document.getElementById("funcionarioCracha");
const btnCadastrar = document.getElementById("btnCadastrarCracha");
const tabela = document.getElementById("tabelaCrachas");

function formatarData(data) {

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function renderizarTabela() {

    tabela.innerHTML = "";

    crachas.forEach(cracha => {

        tabela.innerHTML += `
            <tr>
                <td>${cracha.numero}</td>
                <td>${formatarData(cracha.validade)}</td>
                <td>${cracha.funcionario}</td>
                <td>
                    <button class="btn-edit"
                            onclick="editarCracha(${cracha.id})">
                        Editar
                    </button>

                    <button class="btn-delete"
                            onclick="excluirCracha(${cracha.id})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

btnCadastrar.addEventListener("click", () => {

    const numero = numeroInput.value.trim();
    const validade = validadeInput.value;
    const funcionario = funcionarioInput.value;

    if (!numero || !validade || !funcionario) {

        alert("Preencha todos os campos.");
        return;
    }

    if (editandoId !== null) {

        const cracha = crachas.find(
            c => c.id === editandoId
        );

        cracha.numero = numero;
        cracha.validade = validade;
        cracha.funcionario = funcionario;

        editandoId = null;

        btnCadastrar.textContent = "Cadastrar Crachá";

    } else {

        crachas.push({
            id: crachas.length
                ? crachas[crachas.length - 1].id + 1
                : 1,
            numero,
            validade,
            funcionario
        });
    }

    numeroInput.value = "";
    validadeInput.value = "";
    funcionarioInput.selectedIndex = 0;

    renderizarTabela();
});

function editarCracha(id) {

    const cracha = crachas.find(
        c => c.id === id
    );

    numeroInput.value = cracha.numero;
    validadeInput.value = cracha.validade;
    funcionarioInput.value = cracha.funcionario;

    editandoId = id;

    btnCadastrar.textContent = "Salvar Alterações";
}

function excluirCracha(id) {

    if (!confirm("Deseja excluir este crachá?")) {
        return;
    }

    crachas = crachas.filter(
        cracha => cracha.id !== id
    );

    renderizarTabela();
}

renderizarTabela();

console.log("CRACHA JS CARREGADO");
const API_URL = "http://localhost:3000/alunos";

const form = document.getElementById("form-aluno");
const listaAlunos = document.getElementById("lista-alunos");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const inputId = document.getElementById("aluno-id");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputCurso = document.getElementById("curso");

// Carregar alunos ao iniciar
document.addEventListener("DOMContentLoaded", carregarAlunos);

// Função para carregar alunos da API
async function carregarAlunos() {
    try {
        const response = await fetch(API_URL);
        const alunos = await response.json();
        renderizarAlunos(alunos);
    } catch (error) {
        console.error("Erro ao carregar alunos:", error);
        alert("Erro ao carregar a lista de alunos.");
    }
}

// Função para renderizar a lista de alunos no HTML
function renderizarAlunos(alunos) {
    listaAlunos.innerHTML = "";
    alunos.forEach(aluno => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="aluno-info">
                <strong>${aluno.nome}</strong> - ${aluno.idade} anos - ${aluno.curso}
            </div>
            <div class="actions">
                <button class="btn-editar" onclick="prepararEdicao('${aluno._id}', '${aluno.nome}', ${aluno.idade}, '${aluno.curso}')">Editar</button>
                <button class="btn-deletar" onclick="deletarAluno('${aluno._id}')">Excluir</button>
            </div>
        `;
        listaAlunos.appendChild(li);
    });
}

// Evento de submit do formulário (Criar ou Atualizar)
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = inputId.value;
    const aluno = {
        nome: inputNome.value,
        idade: inputIdade.value,
        curso: inputCurso.value
    };

    if (id) {
        await atualizarAluno(id, aluno);
    } else {
        await criarAluno(aluno);
    }
});

// Função para criar novo aluno
async function criarAluno(aluno) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(aluno)
        });

        if (response.ok) {
            limparFormulario();
            carregarAlunos();
        } else {
            alert("Erro ao criar aluno.");
        }
    } catch (error) {
        console.error("Erro ao criar aluno:", error);
    }
}

// Função para atualizar aluno (Requisito Principal)
async function atualizarAluno(id, aluno) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(aluno)
        });

        if (response.ok) {
            alert("Aluno atualizado com sucesso!");
            limparFormulario();
            carregarAlunos();
        } else {
            alert("Erro ao atualizar aluno.");
        }
    } catch (error) {
        console.error("Erro ao atualizar aluno:", error);
    }
}

// Função para deletar aluno
async function deletarAluno(id) {
    if (!confirm("Tem certeza que deseja excluir este aluno?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            carregarAlunos();
        } else {
            alert("Erro ao excluir aluno.");
        }
    } catch (error) {
        console.error("Erro ao excluir aluno:", error);
    }
}

// Função para preparar o formulário para edição
window.prepararEdicao = function(id, nome, idade, curso) {
    inputId.value = id;
    inputNome.value = nome;
    inputIdade.value = idade;
    inputCurso.value = curso;

    btnSalvar.textContent = "Atualizar Aluno";
    btnSalvar.style.backgroundColor = "#ffc107";
    btnSalvar.style.color = "#000";
    btnCancelar.style.display = "inline-block";
};

// Botão de cancelar edição
btnCancelar.addEventListener("click", limparFormulario);

function limparFormulario() {
    form.reset();
    inputId.value = "";
    btnSalvar.textContent = "Adicionar Aluno";
    btnSalvar.style.backgroundColor = "#28a745";
    btnSalvar.style.color = "white";
    btnCancelar.style.display = "none";
}

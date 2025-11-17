let editandoId = null;

async function carregarClientes() {
    const response = await fetch('http://localhost:3000/igor22B');
    const clientes = await response.json();

    let html = '<table><tr><th>CPF</th><th>Nome</th><th>Nascimento</th><th>Email</th><th>Telefone</th><th>Editar</th></tr>';

    clientes.forEach(cliente => {
        html += `<tr cpf="cliente-${cliente.cpf}">
        <td>${cliente.cpf}</td>
        <td cpf="c-${cliente.cpf}-1">${cliente.nome}</td>
        <td cpf="c-${cliente.cpf}-2">${cliente.nascimento}</td>
        <td cpf="c-${cliente.cpf}-3">${cliente.email}</td>
        <td cpf="c-${cliente.cpf}-4">${cliente.telefone}</td>
       
        <td><button class="btn-editar" onclick="editarCliente(${cliente.cpf})">✏️</button></td>
        </tr>`;
    });

    document.getElementById('tabelaCliente').innerHTML = html + '</table>';
}

function editarCliente(cpf) {
    if (editandoCpf) return alert('Salve ou cancele a edição atual primeiro!');

    editandoCpf = cpf;
    document.getElementById(`c-${cpf}-1`).innerHTML = `<input type="text" cpf="i-${cpf}-1" value="${document.getElementById(`c-${cpf}-2`).textContent}" step="0.01">`;
    document.getElementById(`c-${cpf}-2`).innerHTML = `<input type="date" cpf="i-${cpf}-2" value="${document.getElementById(`c-${cpf}-2`).textContent}" step="0.01">`;
    document.getElementById(`c-${cpf}-3`).innerHTML = `<input type="email" cpf="i-${cpf}-3" value="${document.getElementById(`c-${cpf}-3`).textContent}" step="0.01">`;
    document.getElementById(`c-${cpf}-4`).innerHTML = `<input type="telefone" cpf="i-${cpf}-4" value="${document.getElementById(`c-${cpf}-4`).textContent}" step="0.01">`;

    document.querySelector(`#cliente-${cpf} td:last-child`).innerHTML = `
        <button class="btn-salvar" onclick="salvarCliente(${cpf})">💾</button>
        <button class="btn-cancelar" onclick="cancelarEdicao()">❌</button>`;
}

async function salvarCliente(cpf) {
    const response = await fetch(`http://localhost:3000/igor22B/${cpf}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            tipo_combustivel: document.getElementById(`i-${cpf}-0`).value,
            preco: document.getElementById(`i-${cpf}-1`).value,
            volume_abastecido: document.getElementById(`i-${cpf}-2`).value,
            data_abastecimento: document.getElementById(`i-${cpf}-3`).value
        })
    });

    if (response.ok) {
        editandoCpf = null;
        carregarClientes();
    } else {
        alert('Erro ao atualizar!');
    }
}

function cancelarEdicao() {
    editandoId = null;
    carregarClientes();
}

window.onload = carregarClientes;
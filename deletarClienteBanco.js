async function carregarVendas() {
    const response = await fetch('http://localhost:3000/igor22B');
    const clientes = await response.json();

    let html = '<table><tr><th>CPF</th><th>Nome</th><th>Nascimento</th><th>Email</th><th>Telefone</th><th>Editar</th></tr>';

    clientes.forEach(cliente => {
        html += `<tr cpf="cliente-${cliente.cpf}">
        <td>${cliente.cpf}</td>
        <td>${cliente.nome}</td>
        <td>${cliente.nascimento}</td>
        <td>${cliente.email}</td>
        <td>${cliente.telefone}</td>
        <td><button class="btn-deletar" onclick="deletarCliente(${cliente.cpf})">🗑️</button></td>
        </tr>`;
    });

    html += '</table>';
    document.getElementById('tabelaCliente').innerHTML = html;
}

async function deletarCliente(cpf) {
    if (!confirm(`Excluir cliente com cpf ${cpf}?`)) return;

    await fetch(`http://localhost:3000/igor22B/cpf}`, { method: 'DELETE' });
    document.getElementById(`cliente-${cpf}`).remove();
}

window.onload = carregarClientes;

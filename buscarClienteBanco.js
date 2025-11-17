async function listarTodos() {
    const buscaNoBancoDeDados = await fetch('http://localhost:3000/igor22B');
    const respostaObtida = await buscaNoBancoDeDados.json();
    console.log(respostaObtida);
    let html = '<table border="1"><tr><th>CPF</th><th>Nome</th><th>Nascimento</th><th>Email</th><th>Telefone</th></tr>';

    respostaObtida.forEach(igor22B => {
        html += `<tr>
        <td>${igor22B.cpf}</td>
        <td>${igor22B.nome}</td>
        <td>${igor22B.nascimento}</td>
        <td>${igor22B.email}</td>
        <td>${igor22B.telefone}</td>
        </tr>`;
    });

    html += '</table>';
    document.getElementById('resultado').innerHTML = html;
}

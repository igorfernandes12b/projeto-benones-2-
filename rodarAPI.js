const express = require('express');
const cors = require('cors');
const acessaBancoNoServidor = require('./acessaBancoNoServidor');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Criar cliente do banco
app.post('/igor22B', (req, res) => {
    const { cpf, nome, nascimento, email, telefone } = req.body;

    const codigoDoMySQL = 'INSERT INTO igor22B (cpf,nome,nascimento,email,telefone) VALUES (?, ?, ?, ?, ?)';

    acessaBancoNoServidor.query(codigoDoMySQL, [cpf,nome,nascimento,email,telefone], (err, results) => {
        if (err) {
            return res.json({ error: 'Erro ao cadastrar' });
        }
        res.json({ message: 'Cliente Cadastrado!' });
    });
});

// Listar cliente do banco
app.get('/igor22B', (req, res) => {
    const codigoDoMySQL = 'SELECT cpf, nome, date, email, telefone FROM igor22B';

    acessaBancoNoServidor.query(codigoDoMySQL, (err, results) => {
        if (err) {
            return res.json({ error: 'Erro ao buscar' });
        }
        res.json(results);
    });
});

// Deletar cliente
app.delete('/igor22B/:id', (req, res) => {
    const id = req.params.id;
    const codigoDoMySQL = 'DELETE FROM igor22B WHERE cpf = ?';

    acessaBancoNoServidor.query(codigoDoMySQL, [cpf], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao deletar cliente' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Cliente não encontrado(a)' });
        }

        res.json({ message: 'Cliente excluído(a) com sucesso!' });
    });
});

// Atualizar venda de combustível
app.put('/igor22B/:id', (req, res) => {
    const id = req.params.id;
    const { cpf, nome, nascimento, email, telefone } = req.body;

    const codigoDoMySQL = 'UPDATE igor22B SET nome = ?, nascimento = ?, email = ?, telefone = ? WHERE cpf = ?';

    acessaBancoNoServidor.query(codigoDoMySQL, [cpf,nome,nascimento,email,telefone], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao atualizar cliente' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Cliente não encontrado(a)' });
        }

        res.json({ message: 'Cliente atualizado(a) com sucesso!' });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

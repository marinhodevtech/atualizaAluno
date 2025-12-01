const http = require('http');

const PORT = 3000;

let alunos = [
    { _id: '1', nome: 'João Silva', idade: 20, curso: 'Engenharia de Software' },
    { _id: '2', nome: 'Maria Oliveira', idade: 22, curso: 'Ciência da Computação' },
    { _id: '3', nome: 'Pedro Santos', idade: 21, curso: 'Sistemas de Informação' }
];

const server = http.createServer((req, res) => {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const urlParts = req.url.split('/');
    const resource = urlParts[1];
    const id = urlParts[2];

    if (resource === 'alunos') {
        if (req.method === 'GET' && !id) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(alunos));
        } else if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', () => {
                const novoAluno = JSON.parse(body);
                novoAluno._id = Date.now().toString();
                alunos.push(novoAluno);
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(novoAluno));
            });
        } else if (req.method === 'PUT' && id) {
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', () => {
                const dadosAtualizados = JSON.parse(body);
                const index = alunos.findIndex(a => a._id === id);
                if (index !== -1) {
                    alunos[index] = { ...alunos[index], ...dadosAtualizados };
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(alunos[index]));
                } else {
                    res.writeHead(404);
                    res.end(JSON.stringify({ message: 'Aluno não encontrado' }));
                }
            });
        } else if (req.method === 'DELETE' && id) {
            const index = alunos.findIndex(a => a._id === id);
            if (index !== -1) {
                alunos.splice(index, 1);
                res.writeHead(200);
                res.end();
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({ message: 'Aluno não encontrado' }));
            }
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: 'Rota não encontrada' }));
        }
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Rota não encontrada' }));
    }
});

server.listen(PORT, () => {
    console.log(`Mock Server rodando em http://localhost:${PORT}`);
});

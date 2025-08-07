

const path = require('path');
const EmprestimosDao = require('../dao/EmprestimosDao'); 

module.exports = {
    async listarEmprestimos(req, res) {
        const usuario = req.session?.usuario;

        if (!usuario) {
            return res.redirect('/login');
        }

        try {
            console.log('ID do usuário logado:', usuario._id);
            const emprestimos = await EmprestimosDao.listarEmprestimos(usuario._id);

            res.send(`
                <!DOCTYPE html>
                <html lang="pt-br">
                <head>
                  <meta charset="UTF-8">
                  <title>Meus Empréstimos</title>
                  <link rel="stylesheet" href="/estiloPagina.css">
                  <style>
                      /* Estilos básicos para a página de empréstimos */
                      body {
                          font-family: Arial, sans-serif;
                          background-color: #f4f4f4;
                          display: flex;
                          justify-content: center;
                          align-items: center;
                          min-height: 100vh;
                          margin: 0;
                          flex-direction: column;
                      }
                      .container {
                          background-color: #fff;
                          padding: 20px 40px;
                          border-radius: 8px;
                          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                          text-align: center;
                          max-width: 800px;
                          width: 100%;
                          margin-top: 20px;
                      }
                      h1 {
                          color: #333;
                          margin-bottom: 20px;
                      }
                      table {
                          width: 100%;
                          border-collapse: collapse;
                          margin-top: 20px;
                      }
                      th, td {
                          border: 1px solid #ddd;
                          padding: 12px;
                          text-align: left;
                      }
                      th {
                          background-color: #f2f2f2;
                          color: #333;
                      }
                      tr:nth-child(even) {
                          background-color: #f9f9f9;
                      }
                      .btn-voltar {
                          margin-top: 20px;
                          padding: 10px 20px;
                          background-color: #007bff;
                          color: white;
                          text-decoration: none;
                          border-radius: 5px;
                          transition: background-color 0.3s ease;
                      }
                      .btn-voltar:hover {
                          background-color: #0056b3;
                      }
                  </style>
               </head>
    <body>
        <div class="container">
            <h1>Meus Empréstimos</h1>
            
            <div class="user-info">
                <p><strong>Matrícula:</strong> ${usuario.matricula}</p>
                <p><strong>Nome:</strong> ${usuario.nome}</p>
                <p><strong>Curso:</strong> ${usuario.curso}</p>
                <p><strong>Email:</strong> ${usuario.email || 'Não informado'}</p>
                <p><strong>Telefone:</strong> ${usuario.telefone || 'Não informado'}</p>
            </div>

             <div class="botoes-acao">
                <a href="telaEmprestimosRenov.html" class="botao-renovar">Renovar Empréstimo</a>
              </div>




            
            <table>
                <thead>
                    <tr>
                        <th>Livro</th>
                        <th>Data de Empréstimo</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${emprestimos.length > 0 ? emprestimos.map(emp => `
                        <tr>
                            <td>${emp.livroId?.titulo || 'Livro não encontrado'}</td>
                            <td>${new Date(emp.dataEmprestimo).toLocaleDateString('pt-BR')}</td>
                            <td>${emp.status}</td>
                        </tr>
                    `).join('') : `
                        <tr>
                            <td colspan="3">Nenhum empréstimo encontrado.</td>
                        </tr>
                    `}
                </tbody>
            </table>
        </div>
       
    </body>
    </html>
            `);
            
        } catch (error) {
            console.error('Erro no EmprestimoController.listarEmprestimos:', error);
            res.status(500).send('Erro ao carregar a página de empréstimos.');
        }
    },

    async registrarEmprestimo(req, res) {
        const { livroId } = req.body;
        const usuario = req.session?.usuario;

        if (!usuario) {
            return res.status(401).send('Não autorizado.');
        }

        if (!livroId) {
            return res.status(400).send('Livro ID é obrigatório.');
        }

        try {
            const novoEmprestimo = await EmprestimosDao.registrarEmprestimo(usuario._id, livroId);
            res.status(201).json(novoEmprestimo);
        } catch (error) {
            console.error('Erro no EmprestimoController.registrarEmprestimo:', error);
            res.status(500).send('Erro ao registrar empréstimo.');
        }
    },

    async devolverLivro(req, res) {
        const { emprestimoId } = req.params;

        try {
            const emprestimoDevolvido = await EmprestimosDao.devolverLivro(emprestimoId);
            res.status(200).json(emprestimoDevolvido);
        } catch (error) {
            console.error('Erro no EmprestimoController.devolverLivro:', error);
            res.status(500).send('Erro ao devolver o livro.');
        }
    }

  
};


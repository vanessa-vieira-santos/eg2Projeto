
const path = require('path');
const UsuarioDao= require('../dao/UsuarioDao'); 

module.exports = {
  autenticar: async (req, res) => {
    const { matricula, senha } = req.body;

    try {

      const loginSucesso = await UsuarioDao.fazerLogin(matricula, senha);

      if (!loginSucesso) {

        return res.redirect('/login?error=invalid_credentials');
      }

      const usuario = await UsuarioDao.buscarPorMatricula(matricula);

      if (!usuario) {
    
        console.error('Erro: Usuário autenticado mas não encontrado na busca por matrícula.');
        return res.redirect('/login?error=server_error');
      }


      req.session.usuario = {
          _id: usuario._id, 
          matricula: usuario.matricula,
          nome: usuario.nome,
          curso: usuario.curso,
          email: usuario.email || '',
          telefone: usuario.telefone || '' 
      };

      res.redirect('/login/area-usuario'); 
      

    } catch (error) {
      console.error('Erro ao autenticar:', error);
  
      res.redirect('/login?error=server_error');
    }
  },


  renderAreaUsuario: (req, res) => {
    const usuario = req.session?.usuario;

    if (!usuario) {
      return res.redirect('/login');
    }

    res.send(`
      <!DOCTYPE html>
      <html lang="pt-br">
      <head>
        <meta charset="UTF-8">
        <title>Área do Usuário</title>
        <link rel="stylesheet" href="/estiloPagina.css">
        <style>
            /* Estilos básicos para o layout, copie para seu estiloPagina.css */
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                margin: 0;
            }
            .container {
                background-color: #fff;
                padding: 20px 40px;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                text-align: center;
                max-width: 500px;
                width: 100%;
            }
            h1 {
                color: #333;
                margin-bottom: 20px;
            }
            header img {
                border-radius: 50%;
                margin-bottom: 20px;
            }
            .user-info p {
                text-align: left;
                margin: 8px 0;
                font-size: 1.1em;
                color: #555;
            }
            .user-info strong {
                color: #333;
            }
            form {
                margin-top: 15px;
            }
            button {
                background-color: #007bff;
                color: white;
                padding: 10px 20px;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-size: 1em;
                margin: 5px;
                transition: background-color 0.3s ease;
            }
            button:hover {
                background-color: #0056b3;
            }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Área do Usuário</h1>
          <header>
            <img src="/imagens/usuario.png" alt="icone de usuario" width="140" height="120"> 
          </header>
          <div class="user-info">
            <p><strong>Matrícula:</strong> ${usuario.matricula}</p>
            <p><strong>Nome:</strong> ${usuario.nome}</p>
            <p><strong>Curso:</strong> ${usuario.curso}</p>
            <p><strong>Email:</strong> ${usuario.email || 'Não informado'}</p>
            <p><strong>Telefone:</strong> ${usuario.telefone || 'Não informado'}</p>
          </div>
          
          <form action="/emprestimos" method="GET">
            <button type="submit">Empréstimos</button>
          </form>
          
        </div>
      </body>
      </html>
    `);
  },
  

  renderEsqueceuSenha: (req, res) => {
    res.sendFile(path.join(__dirname, '../views/telaAlterarSenha.html'));
  },

  renderTelaLogin: (req, res) => {
    res.sendFile(path.join(__dirname, '../views/telaLogin.html'));
  },

    renderTelaCadastro: (req, res) => {
    res.sendFile(path.join(__dirname, '../views/telaCadastro.html'));
  }
};



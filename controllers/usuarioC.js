

const path = require('path');
const Usuario = require('../models/Usuario');
const bcrypt = require('bcrypt');
const usuarioDAO = require('../dao/UsuarioDao'); 

module.exports = {

  renderAreaUsuario: (req, res) => {

    const usuario = req.session?.usuario; 

    if (!usuario) {

      return res.redirect('/login');
     
    }

    res.send(`<!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <title>Área do Usuário</title>
      <link rel="stylesheet" href="/estiloPagina.css">
      <style>
          /* Estilos básicos para o layout */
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
        <form action="/area-usuario/alterar-senha" method="GET">
          <button type="submit">Alterar Senha</button>
        </form>
        <form action="/emprestimos" method="GET">
          <button type="submit">Empréstimos</button>
        </form>
      </div>
    </body>
    </html>`);
  },


  getUserData: async (req, res, next) => {
    try {

      if (req.session?.usuario) {
          return res.status(200).json(req.session.usuario);
      }

   
      const userId = req.session?.userId; 
    

      if (!userId) {
        return res.status(401).json({ message: 'Não autenticado ou sessão inválida.' });
      }


      const usuario = await Usuario.findById(userId);
    
      if (!usuario) {
        return res.status(404).json({ message: 'Dados do usuário não encontrados.' });
      }


      res.status(200).json({
        matricula: usuario.matricula,
        nome: usuario.nome,
        curso: usuario.curso,
        email: usuario.email, 
        telefone: usuario.telefone

      });

    } catch (error) {
      console.error('Erro ao buscar dados do usuário:', error);
      next(error); 
    }
  },

  handleAlterarSenha: (req, res) => {

    res.redirect('/login/esqueceu-senha');
  },


  processarAlterarSenha: async (req, res, next) => {
  
    const userId = req.session?.userId; 

    const { novaSenha, confirmacaoNovaSenha } = req.body;

    if (!userId) {
      return res.status(401).json({ message: 'Não autenticado ou sessão inválida.' });
    }

    if (!novaSenha || !confirmacaoNovaSenha) {
      return res.status(400).json({ message: 'Nova senha e confirmação são obrigatórias.' });
    }

    if (novaSenha !== confirmacaoNovaSenha) {
      return res.status(400).json({ message: 'As senhas não coincidem.' });
    }

    try {
     
      await UsuarioDao.alterarSenha(userId, novaSenha); 

      if (!usuario) {
        return res.status(404).json({ message: 'Usuário não encontrado para alteração de senha.' });
      }

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(novaSenha, saltRounds);

      usuario.senha = hashedPassword; 
      await usuario.save(); 

      res.status(200).json({ message: 'Senha alterada com sucesso!' });

    } catch (error) {
      console.error('Erro ao alterar senha:', error);
      next(error); 
    }
  },


  handleEmprestimos: (req, res) => {
    res.redirect('/emprestimos/telaEmprestimosRenov'); 
  }




};
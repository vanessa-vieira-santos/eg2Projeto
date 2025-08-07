
const path = require('path');
const UsuarioDao = require('../dao/UsuarioDao'); 
const Usuario = require('../models/Usuario');

module.exports = {

  renderTelaCadastro: (req, res) => {
    res.sendFile(path.join(__dirname, '../views/telaCadastro.html'));
  },


  cadastrarUsuario: async (req, res) => {
    const { matricula, nome, email, curso, telefone, senha, senhaConfirmar } = req.body;


    if (senha !== senhaConfirmar) {
      return res.send('<script>alert("As senhas não coincidem. Tente novamente."); window.location.href="/cadastro";</script>');
    }

       try {

         const novoUsuario = new Usuario({ matricula, nome, email, curso, telefone, senha, senhaConfirmar });
         await novoUsuario.save();

         res.send(`Cadastro realizado com sucesso! Bem-vindo, ${nome}!`);
       } catch (error) {
         if (error.code === 11000) {

           res.status(400).send('Email já cadastrado!');
         } else {
           console.error('Erro ao salvar o usuario:', error);
           res.status(500).send('Erro interno ao salvar o usuario.');
         }
       }
  },
};
const path = require('path');
const Usuario = require('../models/Usuario');

module.exports = {

  renderTelaAlterarSenha: (req, res) => {
    res.sendFile(path.join(__dirname, '../views/telaAlterarSenha.html'));
  },


  processarRecuperacaoSenha: (req, res) => {
    const { email } = req.body;
    console.log(`Recuperação de senha solicitada para o email: ${email}`);
    res.send(`Instruções de recuperação de senha enviadas para ${email}`);
  },


  buscarUsuarioPorMatricula: async (req, res) => {
    const { matricula } = req.params;

    try {
      const usuario = await Usuario.findOne({ matricula });

      if (!usuario) {
        return res.status(404).json({ erro: 'Usuário não encontrado!' });
      }

      res.json({
        nome: usuario.nome,
        matricula: usuario.matricula,
      });
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      res.status(500).json({ erro: 'Erro interno ao buscar usuário' });
    }
  },


  alterarSenha: async (req, res) => {
    const { matricula, senha, senhaConfirmar } = req.body;


    console.log(`Recebida requisição de alteração de senha para a matrícula: ${matricula}`);

    if (senha !== senhaConfirmar) {
      return res.send('<script>alert("As senhas não coincidem. Tente novamente."); window.location.href="/esqueceu-senha";</script>');
    }

    try {
   
      const usuarioAtualizado = await Usuario.findOneAndUpdate(
        { matricula: matricula },
        { senha: senha },
        { new: true } 
      );

      // 🐛 LOG: Mostra se o usuário foi encontrado e atualizado
      if (!usuarioAtualizado) {
        console.log(`Usuário com matrícula ${matricula} não encontrado.`);
        return res.send('<script>alert("Usuário com a matrícula fornecida não encontrado."); window.location.href="/esqueceu-senha";</script>');
      }

      console.log(`Senha do usuário com matrícula ${matricula} alterada com sucesso.`);
      res.send('<script>alert("Senha alterada com sucesso!"); window.location.href="/login";</script>');

    } catch (error) {
      // 🐛 LOG: Captura e loga o erro específico
      console.error('Erro detalhado ao alterar a senha:', error);
      res.status(500).send('Erro interno ao alterar a senha.');
    }
  },
};


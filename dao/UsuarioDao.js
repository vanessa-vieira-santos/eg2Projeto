

const Usuario = require('../models/Usuario'); 
const IUsuarioDao = require('./IUsuarioDao'); 


class UsuarioDao extends IUsuarioDao {
    constructor() {
        super(); 
    }


    async buscarPorMatricula(matricula) {
        try {
            return await Usuario.findOne({ matricula });
        } catch (error) {
            console.error('Erro no UsuarioDAO.buscarPorMatricula:', error);
            throw new Error('Erro ao buscar usuário por matrícula.');
        }
    }


        async fazerLogin(matricula, senha) {
        try {
            // BUSCA O USUÁRIO PELA MATRÍCULA E COMPARA A SENHA DIRETAMENTE
            const usuario = await Usuario.findOne({ matricula, senha }); 

            if (!usuario) {
                return false; 
            }

            return true; 
        } catch (error) {
            console.error('Erro no UsuarioDAO_Mongoose.fazerLogin:', error);
            throw new Error('Erro ao realizar login.');
        }
    }

     async alterarSenha(usuarioId, novaSenha) {
        try {
            const usuarioAtualizado = await Usuario.findByIdAndUpdate(
                usuarioId,
                { senha: novaSenha }, 
                { new: true, runValidators: true }
            );

            if (!usuarioAtualizado) {
                throw new Error('Usuário não encontrado para alteração de senha.');
            }
        } catch (error) {
            console.error('Erro no UsuarioDAO_Mongoose.alterarSenha:', error);
            throw new Error('Erro ao alterar senha do usuário.');
        }
    }
}





module.exports = new UsuarioDao();
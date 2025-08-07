
class IUsuarioDao {
    constructor() {
        if (new.target === IUsuarioDao) {
            throw new TypeError("Não é possível instanciar IUsuarioDao diretamente. Use uma classe concreta que a estenda.");
        }
    }


    async buscarPorMatricula(matricula) {
        throw new Error('Método "buscarPorMatricula" deve ser implementado por subclasses.');
    }


    async fazerLogin(matricula, senha) {
        throw new Error('Método "fazerLogin" deve ser implementado por subclasses.');
    }

    async alterarSenha(usuarioId, novaSenha) {
        throw new Error('Método "alterarSenha" deve ser implementado por subclasses.');
    }
}

module.exports = IUsuarioDao;
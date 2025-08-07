
class IEmprestimosDao {
   

    async registrarEmprestimo(usuarioId, livroId) {
        throw new Error("O método registrarEmprestimo deve ser implementado.");
    }
    
    
    async listarEmprestimos(usuarioId) {
        throw new Error("O método listarEmprestimos deve ser implementado.");
    }
    
   
    async devolverLivro(emprestimoId) {
        throw new Error("O método devolverLivro deve ser implementado.");
    }
    
   
    async buscarPorId(id) {
        throw new Error("O método buscarPorId deve ser implementado.");
    }

    
    async criar(emprestimo) {
        throw new Error("O método criar deve ser implementado.");
    }


    async atualizar(emprestimo) {
        throw new Error("O método atualizar deve ser implementado.");
    }

   
    async deletar(id) {
        throw new Error("O método deletar deve ser implementado.");
    }
}

module.exports = IEmprestimosDao;

const mongoose = require('mongoose');
const Emprestimos = require('../models/Emprestimos');
const Emprestimo = require('../models/Emprestimos');
const IEmprestimosDao = require('./IEmprestimosDao');



class EmprestimosDao extends IEmprestimosDao {
    constructor() {
        super();
    }

    async registrarEmprestimo(usuarioId, livroId) {
        try {
            const novoEmprestimo = new Emprestimo({
                usuarioId,
                livroId,
                dataEmprestimo: new Date()
            });
            return await novoEmprestimo.save();
        } catch (error) {
            console.error('Erro em EmprestimoDAO.registrarEmprestimo:', error);
            throw new Error('Erro ao registrar empréstimo.');
        }
    }

   async listarEmprestimos(usuarioId) {
        try {
            // Garanta que o ID está no formato ObjectId
            const objectIdUsuario = new mongoose.Types.ObjectId(usuarioId); 

            return await Emprestimo.find({ usuarioId: objectIdUsuario })
                                   .populate('livroId');
        } catch (error) {
            console.error('Erro em EmprestimoDAO.listarEmprestimos:', error);
            throw new Error('Erro ao listar empréstimos.');
        }
    }

    async devolverLivro(emprestimoId) {
        try {
            const emprestimo = await Emprestimo.findByIdAndUpdate(
                emprestimoId,
                { devolvido: true, dataDevolucao: new Date() },
                { new: true }
            );
            if (!emprestimo) {
                throw new Error('Empréstimo não encontrado.');
            }
            return emprestimo;
        } catch (error) {
            console.error('Erro em EmprestimoDAO.devolverLivro:', error);
            throw new Error('Erro ao devolver livro.');
        }
    }

    async buscarPorId(id) {
        try {
            return await Emprestimo.findById(id);
        } catch (error) {
            console.error('Erro em EmprestimoDAO.buscarPorId:', error);
            throw new Error('Erro ao buscar empréstimo por ID.');
        }
    }

    async criar(emprestimo) {
        try {
            const novoEmprestimo = new Emprestimo(emprestimo);
            return await novoEmprestimo.save();
        } catch (error) {
            console.error('Erro em EmprestimoDAO.criar:', error);
            throw new Error('Erro ao criar empréstimo.');
        }
    }

    async atualizar(emprestimo) {
        try {
            const { _id, ...updateData } = emprestimo;
            return await Emprestimo.findByIdAndUpdate(_id, updateData, { new: true });
        } catch (error) {
            console.error('Erro em EmprestimoDAO.atualizar:', error);
            throw new Error('Erro ao atualizar empréstimo.');
        }
    }

    async deletar(id) {
        try {
            return await Emprestimo.findByIdAndDelete(id);
        } catch (error) {
            console.error('Erro em EmprestimoDAO.deletar:', error);
            throw new Error('Erro ao deletar empréstimo.');
        }
    }

 


}

module.exports = new EmprestimosDao();

//Notas para teste com o mongoDB vanessa

/*  INSERIR NO MONGO LIVRO
 {
  "titulo": "A Arte da Guerra",
  "autor": "Sun Tzu",
  "editora": "Editora XYZ",
  "exemplaresDisponiveis": 5,
  "anoPublicacao": 1999
} */

  /* INSERIR EMPRESTIMOS NO MONGO
  
  {
  "usuarioId": { "$oid": "688e77d686dab5e04edae046" },
  "livroId": { "$oid": "68937dc11a99334c75a0f65c" },
  "dataEmprestimo": { "$date": "2025-08-06T12:00:00.000Z" },
  "dataDevolucaoPrevista": { "$date": "2025-08-20T12:00:00.000Z" },
  "qtdRenovacoes": 0,
  "status": "ativo"
}
*/       //688e77d686dab5e04edae046  usuario    // livro:   6893e769d5efb51fe2be5663
/*
 {
  "usuarioId": { "$oid": "60c72b2f9b1d8e001c8e7e1f" },
  "livroId": { "$oid": "6893e77fd5efb51fe2be5665" },
  "dataEmprestimo": { "$date": "2025-08-04T12:00:00.000Z" },
  "dataDevolucaoPrevista": { "$date": "2025-09-01T12:00:00.000Z" },
  "qtdRenovacoes": 0,
  "status": "ativo"
}    */
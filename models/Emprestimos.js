const mongoose = require('mongoose');
const Schema = mongoose.Schema; 

const Emprestimos = mongoose.model('Emprestimos', new Schema({
    
    usuarioId: {
        type: Schema.Types.ObjectId, 
        ref: 'Usuario', 
        required: true
    },
  
    livroId: {
        type: Schema.Types.ObjectId, 
        ref: 'Livro', 
        required: true
    },
 
    dataEmprestimo: { 
        type: Date, 
        required: true,
        default: Date.now  
    },

    dataDevolucaoPrevista: {
        type: Date, 
        required: true 
    },
   
    dataDevolucaoReal: {
        type: Date, 
        default: null 
    },
  
    qtdRenovacoes: {
        type: Number,
        default: 0, // Inicia em 0
        min: 0 // Não pode ser negativo
    },
    
    status: {
        type: String,
        enum: ['ativo', 'devolvido', 'atrasado', 'renovado'], // Opcoes permitidas
        default: 'ativo'
    }
})); 

module.exports = Emprestimos;



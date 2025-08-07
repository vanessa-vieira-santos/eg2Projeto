const mongoose = require('mongoose');
const Schema = mongoose.Schema; 

const Renovacao = mongoose.model('Renovacao', new Schema({
    usuarioId: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    emprestimoId: {
        type: Schema.Types.ObjectId,
        ref: 'Emprestimos',
        required: true
    },
    dataRenovacao: {
        type: Date,
        required: true,
        default: Date.now
    },
    novaDataDevolucao: {
        type: Date,
        required: true,
    },
}, { timestamps: true })); 

module.exports = Renovacao;

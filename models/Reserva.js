const mongoose = require('mongoose');
const Schema = mongoose.Schema; 

const Reserva = mongoose.model('Reserva', new Schema({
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
    dataReserva: {
        type: Date,
        required: true,
        default: Date.now
    },

}, { timestamps: true })); 

module.exports = Reserva;
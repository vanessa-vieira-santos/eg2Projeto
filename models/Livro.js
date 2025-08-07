const mongoose = require('mongoose');

const Livro = mongoose.model('Livro', {
    titulo: { type: String, required: true, unique: true },
    autor: { type: String, required: true },
    editora: { type: String, required: true },
    exemplaresDisponiveis: { type: Number, required: true, min: 0 }, 
    anoPublicacao: { type: Number }, 
});

module.exports = Livro; 
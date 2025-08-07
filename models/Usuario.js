
const mongoose = require('mongoose');

const Usuario = mongoose.model('Usuario', {
    matricula: { type: String, required: true, unique: true }, 
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true }, 
    curso: String,
    telefone: String,
    senha: { type: String, required: true }, 
})

module.exports = Usuario; 



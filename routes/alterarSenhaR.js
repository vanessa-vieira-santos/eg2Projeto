const express = require('express');
const alterarSenhaC = require('../controllers/alterarSenhaC');
const path = require('path');

const router = express.Router();


router.get('/', alterarSenhaC.renderTelaAlterarSenha);


router.post('/alterar-senha', alterarSenhaC.alterarSenha);


router.post('/esqueceu-senha', alterarSenhaC.processarRecuperacaoSenha);


router.get('/buscar/:matricula', alterarSenhaC.buscarUsuarioPorMatricula);

module.exports = router;
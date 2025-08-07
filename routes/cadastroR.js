
const express = require('express');
const cadastroC = require('../controllers/cadastroC');

const router = express.Router();

router.get('/', cadastroC.renderTelaCadastro);

router.post('/', cadastroC.cadastrarUsuario);

module.exports = router;
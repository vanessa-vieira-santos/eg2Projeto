const express = require('express');
const loginC = require('../controllers/loginC');
const router = express.Router();

router.get('/', loginC.renderTelaLogin);
router.post('/', loginC.autenticar);
router.get('/area-usuario', loginC.renderAreaUsuario);


router.get('/cadastro', loginC.renderTelaCadastro);

router.get('/esqueceu-senha', loginC.renderEsqueceuSenha);

module.exports = router;

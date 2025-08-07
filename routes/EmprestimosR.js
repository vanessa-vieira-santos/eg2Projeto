
const express = require('express');
const emprestimoController = require('../controllers/emprestimosC');
const router = express.Router();


function ensureAuthenticated(req, res, next) {
    if (req.session && req.session.usuario) {
        return next();
    }
    res.redirect('/login');
}


router.get('/', ensureAuthenticated, emprestimoController.listarEmprestimos);

router.post('/registrar', ensureAuthenticated, emprestimoController.registrarEmprestimo);

router.post('/devolver/:emprestimoId', ensureAuthenticated, emprestimoController.devolverLivro);

module.exports = router;
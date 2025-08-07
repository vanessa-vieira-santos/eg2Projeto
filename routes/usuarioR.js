const express = require('express');
const usuarioC = require('../controllers/usuarioC');
const router = express.Router();

router.get('/area', usuarioC.renderAreaUsuario);

module.exports = router;

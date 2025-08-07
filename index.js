
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');

const app = express();
const PORT = 3000;

// ✅ Conexão com o MongoDB Atlas //ZRLMgAiMV13KBCWb senha do cluster "test"
const url = 'mongodb+srv://vieiravanessa24:ZRLMgAiMV13KBCWb@clustersb.flao6qp.mongodb.net/';  // esta no cluster "test"

mongoose.connect(url, { retryWrites: true, w: 'majority' })
  .then(() => console.log('Conectado ao MongoDB com sucesso!'))
  .catch((err) => console.error('Erro ao conectar ao MongoDB:', err));  

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

// ✅ Sessão
app.use(session({
    secret: 'umSegredoQualquer', // Em produção, usar variável de ambiente
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// ✅ Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/imagens', express.static(path.join(__dirname, 'imagens')));

// ✅ Importação de modelos
require('./models/Emprestimos');
require('./models/Livro');
require('./models/Renovacao');
require('./models/Reserva');
require('./models/Usuario');

// ✅ Importação das rotas
const loginRoutes = require('./routes/loginR');
const usuarioRoutes = require('./routes/usuarioR'); 
const EmprestimosRoutes = require('./routes/EmprestimosR'); 
const cadastroR = require('./routes/cadastroR');
const alterarSenhaR = require('./routes/alterarSenhaR');
 

// ✅ Uso das rotas
app.use('/login', loginRoutes);  //http://localhost:3000/login
app.use('/usuario', usuarioRoutes); 
app.use('/emprestimos', EmprestimosRoutes); 
app.use('/cadastro', cadastroR);
app.use('/esqueceu-senha', alterarSenhaR);


// ✅ Rota raiz
app.get('/', (req, res) => {
    res.json({ message: 'Bem-vindo à API do Sistema Bibliotecário!' });
});

// ✅ Middleware de erro global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
        message: err.message || 'Ocorreu um erro interno no servidor.',
        error: process.env.NODE_ENV === 'production' ? {} : err
    });
});

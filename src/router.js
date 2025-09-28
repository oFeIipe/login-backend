import express from 'express'
import loginController from './controllers/loginController.js';
const router = express.Router();

router.post('/Login', (request, response) => loginController.login(request, response));
router.post('/Cadastro', (request, response) => loginController.cadastrar(request, response));
router.get('/', (request, response) => loginController.getTeste(request, response));

export default router;
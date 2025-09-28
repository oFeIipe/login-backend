import crypto from 'crypto'
import usuarioModel from '../models/usuarioModel.js'

const getHash = (senha) => {
    const hash = crypto.createHash('sha256');
    hash.update(senha);
    return hash.digest('hex');
}


const cadastrar = async (request, response) =>{
    try{
        request.body.senha = getHash(request.body.senha);

        const userData = await  usuarioModel.cadastrar({
            nome: request.body.nome,
            senha: request.body.senha,
            email: request.body.email
        });

        return response.status(201).json(userData);
    }
    catch(ex){
        if(ex.name === 'ValidationError')
            return response.status(409).json({message: ex.message});
        
        return response.status(500).json({message: ex.message});
    }
}

const login = async (request, response) =>{
    try{
        const userData = await usuarioModel.logar({
            email: request.body.email,
            senha: getHash(request.body.senha)
        });

        return response.status(200).json(userData);
    }
    catch(ex){
        if(ex.name === 'ValidationError'){
            return response.status(409).json({message: ex.message});
        }
        
        return response.status(500).json({message: ex.message});
        
    }
}

export default {
    cadastrar,
    login
}
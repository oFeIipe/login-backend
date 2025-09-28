import connection from "./connection.js";

const cadastrar = async(userData) =>{

    const { nome, senha, email } = userData;

    const userExiste = await getUserByEmail(email);

    if(userExiste.length > 0){
        const error =  new Error('E-mail já utilizado');
        error.name = 'ValidationError';
        throw error;
    }
    
    await connection.execute('INSERT INTO usuarios (nome, senha, email) VALUES (?,?,?)',
        [nome, senha, email]
    );
    return { message: 'Usuário cadastrado com sucesso', userData:{
        nome: nome, 
        email: email
    }}
}

const logar = async (userData) => {
    const { email, senha } = userData;

    if(!email || !senha){
        const error = new Error('E-mail e senha são obrigatórios');
        error.name = 'ValidationError';
        throw error;
    }

    const userExistente = await getUserByEmail(email);

    if(userExistente.length < 1){
        const error = new Error('Usuário não encontrado');
        error.name = 'ValidationError';
        throw error;
    }

    if(userExistente[0].senha !== senha){
        const error = new Error('Senha incorreta');
        error.name = 'ValidationError';
        throw error;
    }

    return {message: 'Usuário logado com sucesso', userData:{
        nome: userExistente[0].nome,
        email: userExistente[0].email
    }}
}

const getUserByEmail = async (email) => {
    const [rows] = await connection.execute('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows;
}

export default {
    cadastrar,
    logar,
    getUserByEmail
};
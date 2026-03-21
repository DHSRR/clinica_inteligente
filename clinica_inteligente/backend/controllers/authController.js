const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { nome, email, senha, cidade, uf, cep, logradouro, bairro, numero, complemento } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({ msg: "Por favor, preencha todos os campos." });
        }

        const novoUsuario = new User({ 
            nome, email, senha, cidade, uf, cep, logradouro, bairro, numero, complemento 
        });
        
        await novoUsuario.save();
        
        res.status(201).json({ message: "Usuário criado com sucesso!" });

    } catch (error) {
                
        if (error.code === 11000) {
            return res.status(400).json({ msg: "Este e-mail já está cadastrado." });
        }
        res.status(400).json({ msg: "Erro ao cadastrar usuário.", detalhes: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await User.findOne({ email });

        if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
            return res.status(401).json({ error: "E-mail ou senha inválidos." });
        }

        const token = jwt.sign(
            { id: usuario._id, cargo: usuario.cargo },
            process.env.JWT_SECRET,
            { expiresIn: '1d' } 
        );

        res.json({
            token,
            cargo: usuario.cargo,
            nome: usuario.nome,
            email: usuario.email,
            crm: usuario.crm,        
            matricula: usuario.matricula,
            cidade: usuario.cidade,
            uf: usuario.uf,
            cep: usuario.cep,
            logradouro: usuario.logradouro,
            bairro: usuario.bairro,
            numero: usuario.numero,
            complemento: usuario.complemento,
            message: "Login realizado com sucesso!"
        });
    } catch (error) {
        res.status(500).json({ error: "Erro interno no servidor." });
    }
};
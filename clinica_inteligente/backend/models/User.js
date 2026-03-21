const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    senha: { type: String, required: true, minlength: 6 },
    cargo: { type: String, enum: ['secretario', 'paciente', 'Cardiologia', 'Pediatria', 'Clinico Geral', 'Ortopedia', 'Dermatologia', 'recepcao', 'agendamento', 'administrativo'], default: 'paciente' },
    crm: { type: String },
    matricula: { type: String },
    cidade: { type: String },
    uf: { type: String },
    cep: { type: String },
    logradouro: { type: String },
    bairro: { type: String },
    numero: { type: String },
    complemento: { type: String },
    dataCriacao: { type: Date, default: Date.now }
});

UserSchema.pre('save', async function () {
    if (!this.isModified('senha')) return;
    this.senha = await bcrypt.hash(this.senha, 10);
});

module.exports = mongoose.model('User', UserSchema);
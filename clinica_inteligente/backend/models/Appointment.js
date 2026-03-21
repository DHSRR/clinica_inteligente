const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    pacienteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    especialidade: {
        type: String,
        required: true,
        enum: ['Cardiologia', 'Pediatria', 'Dermatologia', 'Ortopedia', 'Clinico Geral']
    },
    data: {
        type: Date,
        required: true,
    },
    horario: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        default: 'Agendado',
        enum: ['Agendado', 'Realizado', 'Cancelado']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
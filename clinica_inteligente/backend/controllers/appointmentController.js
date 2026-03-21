const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
    try {
        const { especialidade, data, horario } = req.body;

        const existeAgendamento = await Appointment.findOne({ data, horario });
            if (existeAgendamento) {
        return res.status(400).json({ msg: "Este horário já está ocupado." });
        }

        const newAppointment = new Appointment({
            pacienteId: req.user.id,
            especialidade,
            data,
            horario
        });

        const appointment = await newAppointment.save();
        res.json(appointment);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao agendar.');
    }
};

exports.getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ pacienteId: req.user.id }).sort({ data: 1 });
        res.json(appointments);
    } catch (err) {
        res.status(500).send('Erro ao buscar consultas.');
    }
};

exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('pacienteId', 'nome email') 
            .sort({ data: 1 });
        res.json(appointments);
    } catch (err) {
        res.status(500).send('Erro ao buscar todos os agendamentos.');
    }
};
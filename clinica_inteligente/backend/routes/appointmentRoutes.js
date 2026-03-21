const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const appointmentController = require('../controllers/appointmentController');
const Appointment = require('../models/Appointment');

router.post('/', auth, appointmentController.createAppointment);

router.get('/', auth, appointmentController.getMyAppointments);

router.delete('/:id', auth, async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ msg: 'Agendamento não encontrado.' });
        }

        const eDono = appointment.pacienteId.toString() === req.user.id;
        const eFuncionario = req.user.cargo === 'secretario' || req.user.cargo === 'medico';

        if (!eDono && !eFuncionario) {
            return res.status(401).json({ msg: 'Sem permissão para cancelar esta consulta.' });
        }

        await appointment.deleteOne();
        res.json({ msg: 'Consulta cancelada com sucesso!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao deletar.');
    }
});

module.exports = router;

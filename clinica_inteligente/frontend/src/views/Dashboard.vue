<template>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>Vita Tech Clinic <img :src="iconHospital" class="nav-icon" alt="clinica"></h2>
            </div>
            <nav class="sidebar-nav">
                <ul>
                <li :class="{ active: $route.path === '/dashboard' }" @click="router.push('/dashboard')"> 
                    <img :src="iconHome" class="nav-icon" alt="Início"> Início </li>
                <li :class="{ active: $route.path === '/consultas' }" @click="router.push('/consultas')"> 
                    <img :src="iconCalendar" class="nav-icon" alt="Consultas"> Minhas Consultas</li>
                <li :class="{ active: $route.path === '/perfil' }" @click="router.push('/perfil')"> 
                    <img :src="iconUser" class="nav-icon" alt="Perfil"> Perfil</li>
                </ul>
            </nav>
            <button @click="handleLogout" class="btn-logout">
                Sair <img :src="iconLogout" class="nav-icon" alt="Sair"></button>
        </aside>

        <main class="main-content">
                <header class="top-header">
                    <h1>Bem vindo(a), <img :src="iconPac" class="nav-icon" alt="Paciente"> <span>{{ nomeUsuario || 'Paciente' }}</span>!</h1>
                    <p>Área de Agendamento de Consultas.</p>
                </header>
                
                <section class="dashboard-cards">
                    <div class="info-card">
                        <h3>Próxima(s) Consulta(s)  <img :src="iconConsulta" class="nav-icon-right" alt="Consulta"> </h3>
                        
                        <div class="card-content">
                            <div v-if="successMsg || errorMsg" class="feedback-container">
                                <p v-if="successMsg" class="alert-msg success">
                                    ✅ {{ successMsg }}
                                </p>
                                <p v-if="errorMsg" class="alert-msg error">
                                    ⚠️ {{ errorMsg }}
                                </p>
                            </div>
                            
                            <div v-if="appointments.length > 0" class="appointments-list">
                                <div v-for="app in appointments" 
                                    :key="app._id" 
                                    class="appointment-item" 
                                    :style="{ borderLeftColor: configEspecialidades[app.especialidade]?.cor || '#ccc' }">
                                    
                                    <div class="item-info">
                                        <img :src="configEspecialidades[app.especialidade]?.icon" class="spec-icon" alt="ícone">
                                        <div class="text-details">
                                            <p><strong>{{ app.especialidade }}</strong></p>
                                            <span>{{ new Date(app.data).toLocaleDateString('pt-BR') }} às {{ app.horario }}</span>
                                        </div>

                                        <div v-if="app.previsaoClima" class="clima-item">
                                            <img :src="getIconeClima(app.previsaoClima.condicao, app.previsaoClima.iconCode)" 
                                                class="clima-icon" 
                                                :title="app.previsaoClima.descricao">
                                            <span class="clima-temp">{{ app.previsaoClima.temp }}°C</span>
                                            <small v-if="app.previsaoClima.chuva" class="alerta-chuva">Leve guarda-chuva!</small>
                                        </div>
                                    </div>

                                    <span v-if="getStatus(app.data) === 'hoje'" class="tag-hoje">Hoje</span>
                                    <span v-if="getStatus(app.data) === 'passada'" class="tag-passada">Realizada</span>
                                    
                                    <button @click="deleteAppointment(app)" class="btn-delete" title="Cancelar Consulta">
                                                <img :src="iconDelete" class="btn-delete" alt="botão deletar">
                                    </button>

                                </div>
                            </div>

                            <p v-else class="empty-msg">Nenhum agendamento encontrado.</p>

                            <button @click="openModal" class="btn-primary">Agendar Nova Consulta</button>

                            <div v-if="showDeleteModal" class="modal-overlay">
                                <div class="modal-content delete-modal">
                                    <img :src="iconDelete" class="modal-icon-delete" alt="excluir">
                                    <h2>Confirmar Cancelamento</h2>
                                    <p>Você tem certeza que deseja cancelar a consulta de <strong>{{ appointmentToDelete?.especialidade }}</strong>?</p>
                                    
                                    <div class="modal-actions">
                                        <button class="btn-cancel" @click="closeDeleteModal">Voltar</button>
                                        <button class="btn-primary btn-confirm-delete" @click="confirmDelete">
                                            Sim, Cancelar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
        </main>
    </div>
    <div v-if="showModal" class="modal-overlay">
        <div class="modal-content">
            <h2>Novo Agendamento</h2>
            <p>Preencha os detalhes abaixo para marcar sua consulta</p>
            
            <form @submit.prevent="handleAppointment">
                <div class="input-group">
                    <label>Especialidade</label>
                    <select v-model="specialty" required>
                        <option value="" disable> Selecione uma Especialidade</option>
                        <option value="Cardiologia">Cardiologia</option>
                        <option value="Pediatria">Pediatria</option>
                        <option value="Clinico Geral">Clínico Geral</option>
                        <option value="Ortopedia">Ortopedia</option>
                        <option value="Dermatologia">Dermatologia</option>
                    </select>
                </div>
                <div class="input-group">
                    <label for="">Data e Hora</label>
                    <input type="datetime-local" v-model="date" required />
                </div>

                <p v-if="successMsg" class="success-msg">{{ successMsg }}</p>
                <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

                <div class="modal-actions">
                    <button type="button" class="btn-cancel" @click="closeModal"> Cancelar </button>
                    <button type="submit" class="btn-primary" :disabled="loading"> 
                        {{ loading ? 'Salvando...' : 'Confirmar' }} 
                        </button>
                </div>
            </form>
        </div>
    </div>
    
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import axios from 'axios';

import iconHome from '../assets/home.png';
import iconCalendar from '../assets/calendario.png';
import iconUser from '../assets/perfil.png';
import iconPac from '../assets/paciente.png';
import iconHospital from '../assets/hospital.png';
import iconConsulta from '../assets/agenda.png';
import iconLogout from '../assets/sair.png';
import iconCardio from '../assets/iconCardio.png';
import iconPediatria from '../assets/iconPediatria.png';
import iconClinic from '../assets/iconClinic.png';
import iconOrto from '../assets/iconOrto.png';
import iconDerma from '../assets/iconDerma.png';
import iconDelete from '../assets/delete.png';

import imgSol from '../assets/sun.png';
import imgLua from '../assets/moon.png';
import imgChuva from '../assets/rain.png';
import imgNuvem from '../assets/cloud.png';
import imgSolNuvem from '../assets/sun-cloud.png';
import imgSolChuva from '../assets/rain-day.png';
import imgLuaNuvem from '../assets/moon-night.png';
import imgLuaChuva from '../assets/rain-night.png';

const configEspecialidades = {
    'Cardiologia': { cor: '#e8253e', icon: iconCardio },
    'Pediatria': { cor: '#ff9f43', icon: iconPediatria },
    'Clinico Geral': { cor: '#28c76f', icon: iconClinic },
    'Ortopedia': { cor: '#00cfe8', icon: iconOrto },
    'Dermatologia': { cor: '#9c27b0', icon: iconDerma }
};

const router = useRouter();
const route = useRoute();
const nomeUsuario = ref('');
const appointments = ref([]);
const successMsg = ref('');
const errorMsg = ref('');
const showModal = ref(false);
const showDeleteModal = ref(false);
const appointmentToDelete = ref(null);
const loading = ref(false);
const specialty = ref('');
const date = ref('');

const fetchAppointments = async () => {
    try {
        const token = localStorage.getItem('token');
        const cidadeUsuario = localStorage.getItem('cidade') || 'São Paulo';

        if (!token) return;

        const response = await axios.get('http://localhost:5000/api/appointments', {
        headers: { 'x-auth-token': token } 
        });

        let dadosClima = null;
        try {
            if (!cidadeUsuario || cidadeUsuario === 'undefined') {
                console.warn("Cidade não encontrada, abortando busca de clima.");
                return; 
            }

            const weatherRes = await axios.get(`https://api.weatherapi.com/v1/forecast.json?key=5d153c94984a481195f140137252504&q=${encodeURIComponent(cidadeUsuario)}&days=5&lang=pt`);
            dadosClima = weatherRes.data;
        } catch (wError) {
            console.error("Erro na WeatherAPI:", wError);
        }

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0); 

        appointments.value = response.data
            .filter(app => {
                const dataConsulta = new Date(app.data);
                dataConsulta.setHours(0, 0, 0, 0);

                return dataConsulta.getTime() >= hoje.getTime();
            })
            .map(app => {
                const dataConsultaStr = new Date(app.data).toISOString().split('T')[0];
                const previsaoDia = dadosClima?.forecast.forecastday.find(f => f.date === dataConsultaStr);

                return {
                    ...app,
                    previsaoClima: previsaoDia ? {
                        temp: Math.round(previsaoDia.day.avgtemp_c),
                        condicao: previsaoDia.day.condition.text,
                        iconCode: previsaoDia.day.condition.icon.includes('night') ? 'n' : 'd', 
                        descricao: previsaoDia.day.condition.text,
                        chuva: previsaoDia.day.daily_will_it_rain === 1
                    } : null
                };
            })
            .sort((a, b) => new Date(a.data) - new Date(b.data));

            } catch (error) {
                console.error("Erro geral:", error);
            }
};

const deleteAppointment = (app) => {
    appointmentToDelete.value = app;
    showDeleteModal.value = true;
};

const closeDeleteModal = () => {
    showDeleteModal.value = false;
    appointmentToDelete.value = null;
};

const confirmDelete = async () => {
    const id = appointmentToDelete.value._id;
    successMsg.value = '';
    errorMsg.value = '';

    try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/appointments/${id}`, {
            headers: { 'x-auth-token': token }
        });

        appointments.value = appointments.value.filter(app => app._id !== id);
        successMsg.value = 'Consulta cancelada com sucesso!';
        closeDeleteModal(); 

        setTimeout(() => { successMsg.value = ''; }, 3000);
    } catch (error) {
        errorMsg.value = 'Erro ao cancelar. Tente novamente.';
        closeDeleteModal();
        setTimeout(() => { errorMsg.value = ''; }, 3000);
    }
};

onMounted(() => {
    const nome = localStorage.getItem('usuario');
    if (!nome) {
        router.push('/');
    } else {
        nomeUsuario.value = nome;
        fetchAppointments();
    }
});

const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    localStorage.removeItem('cidade');
    localStorage.removeItem('uf');
    localStorage.clear();
    router.push('/');
};

const openModal = () => {
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
    specialty.value = '';
    date.value = '';
    successMsg.value = '';
    errorMsg.value = '';
};

const handleAppointment = async () => {
    loading.value = true;
    successMsg.value = '';
    errorMsg.value = '';

    try {
        const token = localStorage.getItem('token');

        if (!token) {
            errorMsg.value = 'Sessão inválida. Faça login novamente.';
            return;
        }

        const payload = {
            especialidade: specialty.value,
            data: date.value,
            horario: new Date(date.value).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        };

        await axios.post('http://localhost:5000/api/appointments', payload,{
            headers: { 'x-auth-token': token }
        });
    
        successMsg.value = 'Agendamento realizado com sucesso!';

        await fetchAppointments();

        setTimeout(() => {
            closeModal();
        }, 2000);
    } catch (err) {
        console.error("Erro ao realizar agendamento:", err.response?.data);
        errorMsg.value = err.response?.data?.msg || 'Erro ao realizar agendamento.';
    } finally {
        loading.value = false;
    }
};

const getStatus = (dataConsulta) => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataC = new Date(dataConsulta);
    dataC.setHours(0, 0, 0, 0);

    if (dataC.getTime() === hoje.getTime()) return 'hoje';
    if (dataC.getTime() < hoje.getTime()) return 'passada';
    return 'futura';
};

const getIconeClima = (condicao, iconCode) => {
    const desc = condicao.toLowerCase();
    const isNight = iconCode && iconCode.includes('night');

    if (desc.includes('sol') || desc.includes('limpo')) {
        return isNight ? imgLua : imgSol;
    }
    if (desc.includes('nublado') || desc.includes('nuvens')) {
        return isNight ? imgLuaNuvem : imgSolNuvem;
    }
    if (desc.includes('chuva') || desc.includes('garoa')) {
        return isNight ? imgLuaChuva : imgSolChuva;
    }
    return imgNuvem;
};
</script>

<style scoped>
@import '../css/dashboard.css';
</style>
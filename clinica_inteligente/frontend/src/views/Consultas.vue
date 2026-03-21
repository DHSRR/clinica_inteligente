<template>
    <div class="dashboard-layout">
        <aside class="sidebar">
        <div class="sidebar-header">
            <h2>Vita Tech Clinic <img :src="iconHospital" class="nav-icon" alt="clinica"></h2>
        </div>
        <nav class="sidebar-nav">
            <ul>
            <li @click="router.push('/dashboard')"> <img :src="iconHome" class="nav-icon"> Início </li>
            <li class="active"> <img :src="iconCalendar" class="nav-icon"> Minhas Consultas</li>
            <li @click="router.push('/perfil')"> <img :src="iconUser" class="nav-icon"> Perfil</li>
            </ul>
        </nav>
        <button @click="handleLogout" class="btn-logout">Sair <img :src="iconLogout" class="nav-icon"></button>
        </aside>

        <main class="main-content">
        <header class="top-header">
            <h1>Histórico de Consultas</h1>
            <p>Gerencie seus agendamentos passados e futuros.</p>
        </header>

        <div class="filter-bar">
            <button :class="{ active: filtro === 'todas' }" @click="filtro = 'todas'">Todas</button>
            <button :class="{ active: filtro === 'futuras' }" @click="filtro = 'futuras'">Próximas</button>
            <button :class="{ active: filtro === 'passadas' }" @click="filtro = 'passadas'">Realizadas</button>
        </div>

        <section class="dashboard-cards">
            <div class="info-card">
            <div v-if="consultasFiltradas.length > 0" class="appointments-list">
                <div v-for="app in consultasFiltradas" :key="app._id" class="appointment-item" 
                    :style="{ borderLeftColor: configEspecialidades[app.especialidade]?.cor, opacity: getStatus(app.data) === 'passada' ? 0.7 : 1 }">
                
                <div class="item-info">
                    <img :src="configEspecialidades[app.especialidade]?.icon" class="spec-icon">
                    <div class="text-details">
                    <p><strong>{{ app.especialidade }}</strong></p>
                    <span>{{ new Date(app.data).toLocaleDateString('pt-BR') }} às {{ app.horario }}</span>
                    </div>
                    <span :class="['status-badge', getStatus(app.data)]">
                    {{ getStatus(app.data) === 'passadas' ? 'Realizada' : 'Agendada' }}
                    </span>
                </div>
                </div>
            </div>
            <p v-else class="empty-msg">Nenhuma consulta encontrada para este filtro.</p>
            </div>
        </section>
        </main>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

import iconHome from '../assets/home.png';
import iconCalendar from '../assets/calendario.png';
import iconUser from '../assets/perfil.png';
import iconHospital from '../assets/hospital.png';
import iconLogout from '../assets/sair.png';
import iconCardio from '../assets/iconCardio.png';
import iconPediatria from '../assets/iconPediatria.png';
import iconClinic from '../assets/iconClinic.png';
import iconOrto from '../assets/iconOrto.png';
import iconDerma from '../assets/iconDerma.png';

const router = useRouter();
const appointments = ref([]);
const filtro = ref('todos');

const configEspecialidades = {
    'Cardiologia': { cor: '#e8253e', icon: iconCardio },
    'Pediatria': { cor: '#ff9f43', icon: iconPediatria },
    'Clinico Geral': { cor: '#28c76f', icon: iconClinic },
    'Ortopedia': { cor: '#00cfe8', icon: iconOrto },
    'Dermatologia': { cor: '#9c27b0', icon: iconDerma }
};

const getStatus = (dataConsulta) => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    const dataC = new Date(dataConsulta);
    const dataLocal = new Date(dataC.getUTCFullYear(), dataC.getUTCMonth(), dataC.getUTCDate());

    return dataLocal.getTime() < hoje.getTime() ? 'passadas' : 'futuras';
};

const consultasFiltradas = computed(() => {
    if (filtro.value === 'todos' || filtro.value === 'todas') return appointments.value;
    return appointments.value.filter(app => getStatus(app.data) === filtro.value);
});

const fetchAppointments = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/appointments', {
            headers: { 'x-auth-token': token }
        });
        appointments.value = response.data.sort((a, b) => new Date(b.data) - new Date(a.data));
    } catch (error) {
        console.error("Erro ao buscar histórico:", error);
    }
};

const handleLogout = () => {
    localStorage.clear();
    router.push('/');
};

onMounted(fetchAppointments);
</script>

<style scoped>
@import '../css/dashboard.css';
@import '../css/consultas.css';
</style>
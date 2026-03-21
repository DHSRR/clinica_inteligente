<template>
    <div class="home-container">
        <header class="home-header">
        <img :src="iconHospital" alt="Logo" class="main-logo">
        <h1>Vita Tech Clinic</h1>
        <p>Bem-vindo ao seu Sistema de Atendimento Inteligente</p>
        </header>

        <div class="selection-grid">
        <div class="select-card" @click="irParaLogin('paciente')">
            <div class="icon-circle patient">
            <img :src="iconPaciente" alt="Paciente">
            </div>
            <h3>Paciente</h3>
            <p>Acessar Marcação e Verificar consultas.</p>
        </div>

        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import iconHospital from '../assets/hospital.png';
import iconPaciente from '../assets/paciente.png';

const router = useRouter();

const irParaLogin = (tipo) => {
    localStorage.setItem('tipoAcesso', tipo);
    router.push('/login');
};
</script>

<style scoped>
@import '../css/home.css';
</style>
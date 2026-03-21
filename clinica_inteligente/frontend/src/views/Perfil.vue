<template>
    <div class="dashboard-layout">
        <aside class="sidebar">
        <div class="sidebar-header">
            <h2>Vita Tech Clinic <img :src="iconHospital" class="nav-icon" alt="clinica"></h2>
        </div>
        <nav class="sidebar-nav">
            <ul>
            <li @click="router.push('/dashboard')"> <img :src="iconHome" class="nav-icon"> Início </li>
            <li @click="router.push('/consultas')"> <img :src="iconCalendar" class="nav-icon"> Minhas Consultas</li>
            <li class="active"> <img :src="iconUser" class="nav-icon"> Perfil</li>
            </ul>
        </nav>
        <button @click="handleLogout" class="btn-logout">Sair 
            <img :src="iconLogout" class="nav-icon">
        </button>
        </aside>

        <main class="main-content">
        <header class="top-header">
            <h1>Meu Perfil</h1>
            <p>Informações Cadastrais.</p>
        </header>

        <section class="dashboard-cards">
            <div class="info-card profile-card">
            <div class="profile-header">
                <img :src="iconUserLarge" class="profile-avatar" alt="Avatar">
                <h2>{{ userData.nome }}</h2>
                <span class="badge-paciente">Paciente Verificado</span>
            </div>

            <div class="profile-details">
                <div class="detail-group full-width">
                    <label>E-mail</label>
                    <p>{{ userData.email }}</p>
                </div>

                <div class="detail-group full-width">
                    <label>Logradouro / Rua</label>
                    <p>{{ userData.logradouro }}</p>
                </div>

                <div class="grid-endereco-detalhes">
                    <div class="detail-group">
                        <label>Bairro</label>
                        <p>{{ userData.bairro }}</p>
                    </div>
                    <div class="detail-group">
                        <label>Nº</label>
                        <p>{{ userData.numero }}</p>
                    </div>
                    <div class="detail-group">
                        <label>Complemento</label>
                        <p>{{ userData.complemento || '-' }}</p>
                    </div>
                </div>

                <div class="grid-cep-cidade">
                    <div class="detail-group">
                        <label>CEP</label>
                        <p>{{ userData.cep }}</p>
                    </div>
                    <div class="detail-group">
                        <label>Cidade / UF</label>
                        <p>{{ userData.cidade }} - {{ userData.uf }}</p>
                    </div>
                </div>
            </div>
            </div>
        </section>
        </main>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import iconHome from '../assets/home.png';
import iconCalendar from '../assets/calendario.png';
import iconUser from '../assets/perfil.png';
import iconUserLarge from '../assets/paciente.png';
import iconHospital from '../assets/hospital.png';
import iconLogout from '../assets/sair.png';

const router = useRouter();
const userData = ref({
    nome: '',
    email: '',
    logradouro: '',
    bairro: '',
    numero: '',
    complemento: '',
    cep: '',
    cidade: '',
    uf: ''
});

onMounted(() => {
    userData.value = {
        nome: localStorage.getItem('usuario') || 'Não informado',
        email: localStorage.getItem('email') || 'Não informado',
        cep: localStorage.getItem('cep') || 'Não informado',
        logradouro: localStorage.getItem('logradouro') || 'Não informado',
        bairro: localStorage.getItem('bairro') || 'Não informado',
        numero: localStorage.getItem('numero') || 'Não informado',
        complemento: localStorage.getItem('complemento') || '',
        cidade: localStorage.getItem('cidade') || 'Não informada',
        uf: localStorage.getItem('uf') || '--'
    };

    console.log("Dados carregados do LocalStorage:", userData.value);
});

const handleLogout = () => {
    localStorage.clear();
    router.push('/');
};
</script>

<style scoped>
@import '../css/dashboard.css';
@import '../css/perfil.css';
</style>
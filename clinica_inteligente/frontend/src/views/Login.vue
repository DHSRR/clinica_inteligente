<template>
    <div class="login-container">
        <div class="login-card">
        <h2>Vita Tech Clinic <img :src="iconHospital" class="nav-icon" alt="clinica"></h2>
        <p>Acesse sua conta para agendamentos</p>
        
        <form @submit.prevent="handleLogin">
            <div class="input-group">
            <label>E-mail</label>
            <input v-model="email" type="email" placeholder="seu@email.com" required />
            </div>

            <div class="input-group">
            <label>Senha</label>
            <input v-model="senha" type="password" placeholder="********" required />
            </div>

            <button type="submit" :disabled="loading">
            {{ loading ? 'Entrando...' : 'Entrar' }}
            </button>
            <p style="margin-top: 15px; font-size: 0.9rem;">
                Ainda não tem conta? <router-link to="/register">Cadastre-se</router-link>
            </p>
        </form>
        
        <p v-if="sucesso" class="success-msg">{{ sucesso }}</p>
        <p v-if="erro" class="error-msg">{{ erro }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import iconHospital from '../assets/hospital.png';

const router = useRouter();
const email = ref('');
const senha = ref('');
const erro = ref('');
const loading = ref(false);
const sucesso = ref('');

const handleLogin = async () => {
    loading.value = true;
    erro.value = '';
    sucesso.value = '';
    try {
        const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: email.value,
        senha: senha.value
        });
        
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('usuario', response.data.nome);
        localStorage.setItem('email', email.value);
        localStorage.setItem('cidade', response.data.cidade);
        localStorage.setItem('uf', response.data.uf);
        localStorage.setItem('logradouro', response.data.logradouro);
        localStorage.setItem('bairro', response.data.bairro);
        localStorage.setItem('numero', response.data.numero);
        localStorage.setItem('complemento', response.data.complemento);
        localStorage.setItem('cep', response.data.cep);
        
        sucesso.value = 'Login realizado! Entrando no sistema...';

        setTimeout(() => {
            router.push('/dashboard');
        }, 1500);  

    } catch (err) {
        console.error(err);
        erro.value = 'E-mail ou senha incorretos.';
    } finally {
        loading.value = false;
    }
};
</script>

<style scoped>
@import '../css/login.css';
</style>
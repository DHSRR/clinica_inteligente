<template>
    <div class="register-container">
        <div class="register-card">
        <h2>Criar Conta <img :src="iconAcount" class="nav-icon" alt="acount"></h2>
        <p>Cadastre-se para agendar suas consultas</p>
        
        <form @submit.prevent="handleRegistro">
            <div class="input-group full-width">
            <label>Nome Completo</label>
            <input v-model="nome" type="text" placeholder="Seu nome" required />
            </div>

            <div class="input-group">
            <label>E-mail</label>
            <input v-model="email" type="email" placeholder="seu@email.com" required />
            </div>

            <div class="input-group">
                <label>CEP</label>
                <input v-model="cep" type="text" placeholder="00000-000" @blur="consultarCEP" maxlength="9" required />
                <span v-if="buscandoCep" class="loading-text">Buscando endereço...</span>
            </div>

                <div class="input-group">
                    <label>Logradouro / Rua</label>
                    <input v-model="logradouro" type="text" placeholder="Preenchido pelo CEP" readonly />
                </div>

                <div class="grid-endereco-detalhes">

                    <div class="input-group">
                        <label>Bairro</label>
                        <input v-model="bairro" type="text" readonly />
                    </div>
                    <div class="input-group">
                        <label>Número</label>
                        <input v-model="numero" type="text" placeholder="Ex: 123" required />
                    </div>
                    <div class="input-group">
                        <label>Complemento</label>
                        <input v-model="complemento" type="text" placeholder="Ex: Apt, Bloco" />
                    </div>
                </div>

                <div class="grid-cidade-uf">

                        <div class="input-group">
                            <label>Cidade</label>
                            <input v-model="cidade" type="text" readonly />
                        </div>
                        
                        <div class="input-group">
                            <label>UF</label>
                            <input v-model="uf" type="text" readonly />
                        </div>
                    </div>

            <div class="input-group">
                <label>Senha</label>
                <input v-model="senha" type="password" placeholder="Mínimo 6 caracteres" required minlength="6"/>
            </div>

            <button type="submit" :disabled="loading">
            {{ loading ? 'Cadastrando...' : 'Criar Conta' }}
            </button>
        </form>
        
        <p class="link-voltar">
            Já tem conta? <router-link to="/">Faça Login</router-link>
        </p>
        
        <p v-if="sucesso" class="success-msg">{{ sucesso }}</p>
        <p v-if="erro" class="error-msg">{{ erro }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import iconAcount from '../assets/acount.png';

const nome = ref('');
const email = ref('');
const senha = ref('');
const cep = ref('');
const logradouro = ref('');
const numero = ref('');
const complemento = ref('');
const bairro = ref('');
const cidade = ref('');
const uf = ref('');
const buscandoCep = ref(false);

const erro = ref('');
const loading = ref(false);
const router = useRouter();
const sucesso = ref('');

const consultarCEP = async () => {
    const cepLimpo = cep.value.replace(/\D/g, ''); 
    
    if (cepLimpo.length !== 8) return;

    buscandoCep.value = true;
    erro.value = '';

    try {
        const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        if (response.data.erro) {
            erro.value = 'CEP não encontrado.';
        } else {
            logradouro.value = response.data.logradouro;
            bairro.value = response.data.bairro;
            cidade.value = response.data.localidade;
            uf.value = response.data.uf;
        }
    } catch (err) {
        erro.value = 'Erro ao buscar o CEP.';
    } finally {
        buscandoCep.value = false;
    }
};

const handleRegistro = async () => {
    loading.value = true;
    erro.value = '';
    sucesso.value = '';
    try {
        await axios.post('http://localhost:5000/api/auth/register', {
            nome: nome.value,
            email: email.value,
            senha: senha.value,
            cep: cep.value,
            logradouro: logradouro.value,
            numero: numero.value,
            complemento: complemento.value,
            bairro: bairro.value,
            cidade: cidade.value,
            uf: uf.value       
    });
        localStorage.setItem('usuario', nome.value);
        localStorage.setItem('email', email.value);
        localStorage.setItem('cep', cep.value);    
        localStorage.setItem('logradouro', logradouro.value);
        localStorage.setItem('bairro', bairro.value);
        localStorage.setItem('numero', numero.value);
        localStorage.setItem('complemento', complemento.value || ''); 
        localStorage.setItem('cidade', cidade.value);
        localStorage.setItem('uf', uf.value);
        
        sucesso.value = 'Conta criada com sucesso! Redirecionando...';
        setTimeout(() => router.push('/'), 2000);
    } catch (err) {
        erro.value = err.response?.data?.msg || err.response?.data?.detalhes || 'Erro ao cadastrar.';
    } finally {
        loading.value = false;
    }
};
</script>

<style scoped>
@import '../css/register.css';
</style>
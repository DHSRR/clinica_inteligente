import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Dashboard from '../views/Dashboard.vue'
import Consultas from '../views/Consultas.vue'
import Perfil from '../views/Perfil.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/login', name: 'Login', component: Login },
    { path: '/register', name: 'Register', component: Register },
    { path: '/dashboard', name: 'Dashboard', component: Dashboard },
    { path: '/perfil', name: 'Perfil', component: Perfil }, 
    { path: '/consultas', name: 'Consultas', component: Consultas }
]

    const router = createRouter({
        history: createWebHistory(),
        routes
})

export default router
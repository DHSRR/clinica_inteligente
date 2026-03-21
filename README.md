# Vita Tech Clinic 🏥 - Sistema de Agendamento

Bem-vindo ao repositório da **Vita Tech Clinic**, uma aplicação web desenvolvida para facilitar o agendamento de consultas médicas, focada na experiência do paciente. Este projeto faz parte da avaliação AVA2.

## Sobre o Projeto
O sistema permite que pacientes se cadastrem utilizando a integração com a API ViaCEP, realizem login e gerenciem seus agendamentos de forma intuitiva. Toda a interface foi simplificada para garantir um fluxo direto e sem distrações.



## Funcionalidades Principais
- **Cadastro de Paciente:** 
Registro com validação de CEP e preenchimento automático de endereço.

- **Autenticação:** 
Sistema de login seguro com feedback visual de sucesso/erro.

- **Dashboard Personalizado:** 
Saudação ao usuário e resumo de atividades.

- **Agendamento de Consultas:** 
Interface para escolha de especialidades e horários.

- **Histórico de Consultas:** 
Visualização de consultas passadas e futuras com filtros.

- **Perfil do Usuário:** 
Gestão dos dados cadastrais e endereço.

## 🛠️ Tecnologias Utilizadas
- **Framework:** [Vue.js 3](https://vuejs.org/) (Composition API)
- **Ferramenta de Build:** [Vite](https://vitejs.dev/)
- **Estilização:** CSS3 (Design Responsivo)
- **Consumo de API:** [Axios](https://axios-http.com/)
- **Ícones e Assets:** Design personalizado para a clínica.

## 🌐 Integrações (APIs)
- **Backend Local (Sua API):** `http://localhost:5000/api` 
  - Responsável pela autenticação de usuários e persistência dos agendamentos.
- **WeatherAPI:** `https://api.weatherapi.com/` 
  - Utilizada no Dashboard para exibir as condições climáticas em tempo real.
- **ViaCEP:** `https://viacep.com.br/` 
  - Utilizada no formulário de cadastro para busca automática de endereço.



## Como Rodar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/DHSRR/clinica_inteligente.git]
   ```

2. Entre na pasta do projeto:

    cd clinica_inteligente

3. Instale as dependências:

    npm install

4. Execute o servidor de desenvolvimento:

    npm run dev

Acesse: http://localhost:5173 (ou a porta indicada no terminal).

> **⚠️ Atenção:** Para que o Login e o Agendamento funcionem, certifique-se de que o servidor Backend (Node.js) esteja rodando na porta `5000`.

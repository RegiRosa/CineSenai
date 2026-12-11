# 🎬 CineSenai

### Sistema de Gerenciamento de Cinema e Reserva de Ingressos

## 📌 Sobre o Projeto

O **CineSenai** é uma aplicação web desenvolvida como trabalho final do curso de Desenvolvimento Front-End do SENAI. O projeto tem como objetivo simular uma plataforma de cinema, oferecendo aos usuários uma experiência prática e intuitiva para consultar filmes em cartaz, visualizar horários de sessões e realizar reservas de ingressos.

A plataforma apresenta um catálogo de filmes com informações como título, gênero, duração, pôster e descrição. Além disso, permite consultar sessões disponíveis, selecionar poltronas e acompanhar as reservas realizadas.

O sistema conta também com autenticação de usuários e controle de acesso, diferenciando usuários comuns e administradores.

## 🎯 Objetivo do Projeto

Desenvolver uma aplicação web funcional, aplicando na prática os conhecimentos adquiridos durante o curso, especialmente em React, JavaScript, HTML e CSS, além da integração entre Front-End e Back-End por meio de requisições HTTP.

## ✨ Funcionalidades

- **Catálogo de filmes:** visualização dos filmes disponíveis, com pôsteres, títulos, gêneros, duração e descrição.
- **Filmes em destaque:** apresentação de filmes selecionados na página inicial.
- **Pesquisa de filmes:** busca por título ou descrição.
- **Filtro por gênero:** possibilidade de filtrar os filmes de acordo com suas categorias.
- **Detalhes dos filmes:** página individual com informações completas sobre cada título.
- **Consulta de sessões:** visualização dos horários, datas, salas e preços dos ingressos.
- **Autenticação:** sistema de login e gerenciamento de sessão do usuário.
- **Reserva de ingressos:** seleção de poltronas disponíveis e cálculo automático do valor total.
- **Minhas reservas:** consulta e acompanhamento dos ingressos reservados.
- **Cancelamento de reservas:** possibilidade de cancelar reservas ativas.
- **Controle de acesso:** proteção de páginas que exigem autenticação e permissões administrativas.

## 🛠️ Tecnologias Utilizadas

As principais tecnologias utilizadas no desenvolvimento foram:

- **HTML5:** estruturação das páginas.
- **CSS3:** estilização e organização visual da aplicação.
- **JavaScript:** lógica e funcionalidades do sistema.
- **React:** construção da interface por meio de componentes reutilizáveis.
- **React Router DOM:** gerenciamento da navegação entre páginas.
- **Vite:** ferramenta de desenvolvimento e execução do projeto.
- **Fetch API:** comunicação entre Front-End e Back-End por meio de requisições HTTP.
- **Node.js:** execução do servidor de API simulado (Mock Server).

## 📂 Estrutura do Projeto

```text
Projeto-Final-CineSenai/
│
├── mock-server/
│   └── server.js
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── FilmeCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── ...
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── DetalheFilme.jsx
│   │   ├── Login.jsx
│   │   ├── Sessoes.jsx
│   │   ├── ReservaAssentos.jsx
│   │   └── MinhasReservas.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/RegiRosa/Projeto-Final-CineSenai.git
```

### 2. Entre na pasta do projeto

```bash
cd Projeto-Final-CineSenai
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor simulado (Mock Server)

Em um terminal, execute:

```bash
npm run mock
```

### 5. Inicie a aplicação

Em outro terminal, execute:

```bash
npm run dev
```

### 6. Acesse no navegador

```text
http://localhost:3000
```

## 🔑 Acessos para Teste

O projeto possui usuários previamente cadastrados no servidor simulado:

| Tipo de usuário | E-mail | Senha |
|---|---|---|
| Administrador | admin@cine.com | 123456 |
| Usuário comum | user@cine.com | 123456 |

## 📚 Aprendizados

O desenvolvimento do CineSenai proporcionou a aplicação prática de diversos conceitos de programação e desenvolvimento web, como:

- Criação e reutilização de componentes React.
- Gerenciamento de estados com `useState`.
- Utilização de `useEffect` para carregamento de dados.
- Navegação entre páginas com React Router.
- Compartilhamento de informações utilizando Context API.
- Consumo de APIs e requisições assíncronas.
- Manipulação de dados com JavaScript.
- Autenticação e controle de acesso.
- Organização e estruturação de projetos.
- Desenvolvimento de interfaces com CSS.

## 👩‍💻 Considerações Finais

O CineSenai representa a conclusão de uma etapa de aprendizado e desenvolvimento, reunindo conhecimentos de Front-End e integração com Back-End em uma aplicação prática.

Mais do que criar uma interface visual, o projeto buscou desenvolver um sistema com funcionalidades reais de uma plataforma de cinema, proporcionando uma experiência de navegação, consulta e reserva de ingressos.

**Projeto desenvolvido como trabalho final do curso de Desenvolvimento Front-End do SENAI.**

# OdontoPro

Plataforma SaaS para gerenciamento de clínicas odontológicas, com recursos de agendamento online, gestão de serviços, autenticação de usuários e administração de assinaturas.

## 🦷 Sobre o projeto

O **OdontoPro** é uma aplicação web desenvolvida para facilitar a gestão de consultórios e clínicas odontológicas.

A plataforma permite que clínicas organizem seus serviços, disponibilizem horários para agendamento e gerenciem seus atendimentos por meio de um painel administrativo.

O sistema também conta com uma estrutura de assinaturas, permitindo a disponibilização de diferentes planos de utilização.

## ✨ Funcionalidades

- Cadastro e autenticação de usuários.
- Gerenciamento de clínicas.
- Perfis para clínicas e pacientes.
- Agendamento online de consultas.
- Calendário para visualização de agendamentos.
- Gerenciamento de serviços odontológicos.
- Controle de horários disponíveis.
- Painel administrativo.
- Integração com Google OAuth.
- Gerenciamento de assinaturas.
- Pagamentos recorrentes com Stripe.
- Integração com webhooks para atualização de pagamentos.
- Upload e gerenciamento de imagens.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Next.js | Framework para desenvolvimento web |
| React | Construção da interface |
| TypeScript | Tipagem estática |
| Tailwind CSS | Estilização |
| shadcn/ui | Componentes de interface |
| Prisma ORM | Gerenciamento e comunicação com o banco de dados |
| PostgreSQL | Banco de dados relacional |
| NeonDB | Banco de dados PostgreSQL na nuvem |
| NextAuth.js | Autenticação de usuários |
| Google OAuth | Autenticação com conta Google |
| Stripe | Gerenciamento de pagamentos e assinaturas |
| Cloudinary | Armazenamento e gerenciamento de imagens |
| Vercel | Hospedagem e deploy |

## 📂 Estrutura do projeto

```text
odontopro/
├── prisma/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── ...
├── package.json
├── prisma/
└── tsconfig.json
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm
- PostgreSQL ou conta no NeonDB
- Conta no Stripe
- Conta no Cloudinary

### 1. Clone o repositório

```bash
git clone https://github.com/cleanthob/odontopro.git
```

### 2. Entre na pasta do projeto

```bash
cd odontopro
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e configure as credenciais necessárias para o banco de dados, autenticação, pagamentos e armazenamento de imagens.

### 5. Configure o banco de dados

Execute as migrações do Prisma:

```bash
npx prisma migrate dev
```

Gere o Prisma Client:

```bash
npx prisma generate
```

### 6. Execute a aplicação

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## 🎯 Objetivo

O projeto foi desenvolvido para aplicar conhecimentos de desenvolvimento Full Stack, arquitetura de aplicações web, integração com serviços externos, autenticação, gerenciamento de banco de dados e implementação de soluções SaaS.

Também demonstra a integração entre diferentes tecnologias para desenvolver uma plataforma voltada à digitalização e otimização de processos administrativos.

---

**Desenvolvido por Cleantho Beltrão**

[GitHub](https://github.com/cleanthob) · [LinkedIn](https://www.linkedin.com/in/cleantho-beltrao/)

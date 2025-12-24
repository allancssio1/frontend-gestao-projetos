# Sistema de Gestão de Projetos - Frontend

Aplicação frontend desenvolvida em React + TypeScript para gerenciamento de projetos e tarefas.

## Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool e dev server
- **TailwindCSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes UI acessíveis e customizáveis
- **Zustand** - Gerenciamento de estado global
- **TanStack Query (React Query)** - Gerenciamento de estado assíncrono e cache
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **React Router DOM** - Roteamento
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones

## Funcionalidades

### Autenticação
- ✅ Cadastro de usuário
- ✅ Login com email e senha
- ✅ Persistência de sessão (localStorage)
- ✅ Proteção de rotas
- ✅ Logout

### Projetos
- ✅ Listar projetos do usuário
- ✅ Criar novo projeto
- ✅ Editar projeto
- ✅ Excluir projeto
- ✅ Visualizar detalhes do projeto

### Tarefas
- ✅ Listar tarefas por projeto
- ✅ Criar nova tarefa
- ✅ Marcar tarefa como concluída
- ✅ Excluir tarefa
- ✅ Separação visual entre tarefas pendentes e concluídas

### UI/UX
- ✅ Tema claro/escuro
- ✅ Design responsivo (mobile, tablet, desktop)
- ✅ Feedback visual para ações do usuário
- ✅ Validação de formulários
- ✅ Estados de loading e erro
- ✅ Mensagens de confirmação

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── ui/             # Componentes base do shadcn/ui
│   │   ├── ProtectedRoute.tsx
│   │   ├── ProjectDialog.tsx
│   │   ├── TaskItem.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/              # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useProjects.ts
│   │   └── useTasks.ts
│   ├── lib/                # Utilitários
│   │   ├── api.ts         # Cliente Axios configurado
│   │   └── utils.ts       # Funções auxiliares
│   ├── pages/              # Páginas da aplicação
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Projects.tsx
│   │   └── ProjectDetails.tsx
│   ├── schemas/            # Schemas de validação Zod
│   │   ├── authSchemas.ts
│   │   ├── projectSchemas.ts
│   │   └── taskSchemas.ts
│   ├── services/           # Serviços de API
│   │   ├── authService.ts
│   │   ├── projectService.ts
│   │   └── taskService.ts
│   ├── stores/             # Stores Zustand
│   │   └── authStore.ts
│   ├── types/              # Definições de tipos TypeScript
│   │   └── index.ts
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Ponto de entrada
│   └── index.css           # Estilos globais e tema
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Configuração e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Backend rodando em `http://localhost:3333`

### Instalação

```bash
# Instalar dependências
npm install
```

### Executar em Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Visualizar Build de Produção

```bash
npm run preview
```

## API Backend

A aplicação consome a API REST em `http://localhost:3333` com as seguintes rotas:

### Autenticação
- `POST /auth/register` - Cadastro de usuário
- `POST /auth/login` - Login

### Projetos (Autenticadas)
- `GET /projects` - Listar projetos
- `POST /projects` - Criar projeto
- `GET /projects/:id` - Obter projeto
- `PUT /projects/:id` - Atualizar projeto
- `DELETE /projects/:id` - Excluir projeto

### Tarefas (Autenticadas)
- `GET /projects/:id/tasks` - Listar tarefas do projeto
- `POST /projects/:id/tasks` - Criar tarefa
- `PUT /tasks/:id` - Atualizar tarefa
- `DELETE /tasks/:id` - Excluir tarefa

## Gerenciamento de Estado

### Zustand
- `authStore` - Estado de autenticação (usuário, token)

### TanStack Query
- Queries para buscar dados (projetos, tarefas)
- Mutations para criar, atualizar e deletar
- Cache automático e invalidação
- Estados de loading, error e success

## Validação

Todos os formulários utilizam **Zod** para validação de schema e **React Hook Form** para gerenciamento:

- Email válido obrigatório
- Senha mínimo 6 caracteres
- Campos obrigatórios marcados
- Mensagens de erro contextuais

## Responsividade

A aplicação é totalmente responsiva com breakpoints:

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Tema Claro/Escuro

Sistema de temas implementado com:
- Detecção automática de preferência do sistema
- Toggle manual
- Persistência no localStorage
- Transições suaves

## Próximas Melhorias (Opcional)

- [ ] Testes unitários (Vitest)
- [ ] Testes E2E (Playwright)
- [ ] Drag and drop para reordenar tarefas
- [ ] Filtros e busca
- [ ] Paginação
- [ ] Internacionalização (i18n)

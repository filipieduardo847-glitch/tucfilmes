# 🎬 CineStream - Plataforma de Filmes Online

Plataforma completa de streaming de filmes e séries de domínio público com tema de Natal. Desenvolvida com React, TypeScript, tRPC, e MySQL.

![CineStream](https://img.shields.io/badge/Status-Completo-success)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## ✨ Funcionalidades

### 💬 Chat Online em Tempo Real
- **Socket.IO**: Comunicação instantânea entre usuários
- **Histórico de Mensagens**: Últimas 50 mensagens salvas no banco
- **Identificação de Usuário**: Nome e hora de cada mensagem
- **Interface Flutuante**: Botão minimizável no canto da tela
- **Autenticação Requerida**: Apenas usuários logados podem enviar mensagens

### 📊 Analytics de Visitantes
- **Dashboard Administrativo**: Estatísticas completas de acesso
- **Total de Visualizações**: Contador de páginas visitadas
- **Visitantes Únicos**: Rastreamento por IP
- **Conteúdo Mais Assistido**: Top 5 filmes/séries mais populares
- **Taxa de Crescimento**: Comparação dos últimos 7 dias
- **Atividade Recente**: Últimas visualizações em tempo real

### 🎥 Sistema de Filmes e Séries
- **Catálogo Completo**: Navegue por filmes e séries clássicas de domínio público
- **Carousel de Destaques**: Apresentação automática dos conteúdos em destaque
- **Player Integrado**: Suporte para YouTube e Google Drive
- **Categorias**: 15 categorias diferentes (Ação, Terror, Ficção Científica, etc.)
- **Sistema de Tags**: Organização adicional por tags personalizadas

### 🔐 Autenticação e Controle de Acesso
- **Login OAuth**: Sistema de autenticação via Manus Platform
- **RBAC**: Controle de acesso baseado em roles (Admin/User)
- **Perfil de Usuário**: Gerenciamento de conta e preferências

### 💬 Sistema de Comentários e Avaliações
- **Avaliação por Estrelas**: Sistema de 1 a 5 estrelas
- **Comentários**: Usuários podem deixar suas opiniões
- **Moderação**: Admins podem gerenciar todos os comentários
- **Média de Avaliações**: Cálculo automático da nota média

### 🎨 Tema de Natal
- **Animação de Neve**: Flocos de neve caindo pela tela
- **Cores Festivas**: Paleta vermelha e dourada
- **Efeitos Glow**: Cartões com brilho natalino
- **Design Responsivo**: Funciona perfeitamente em mobile e desktop

### 👨‍💼 Painel Administrativo
- **Gerenciamento de Filmes**: CRUD completo (Create, Read, Update, Delete)
- **Gerenciamento de Séries**: Controle de temporadas e episódios
- **Moderação de Comentários**: Visualização e remoção de comentários
- **Upload de Posters**: Sistema de upload de imagens
- **Controle de Destaque**: Marcar conteúdos como destaque

### 🔍 Busca e Filtros
- **Busca em Tempo Real**: Pesquisa por título e descrição
- **Filtro por Categoria**: Navegação por gênero
- **Tabs**: Alternância rápida entre Filmes e Séries

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19**: Biblioteca JavaScript para interfaces
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Framework CSS utility-first
- **Wouter**: Roteamento leve
- **tRPC**: Type-safe API calls
- **Shadcn/ui**: Componentes UI modernos
- **Framer Motion**: Animações suaves

### Backend
- **Node.js 22**: Runtime JavaScript
- **Express 4**: Framework web
- **tRPC 11**: API type-safe
- **Drizzle ORM**: ORM TypeScript-first
- **MySQL/TiDB**: Banco de dados relacional

### Infraestrutura
- **Manus Platform**: Hospedagem e autenticação
- **S3**: Armazenamento de arquivos
- **OAuth**: Autenticação segura

## 📦 Estrutura do Projeto

```
cinestream/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MovieCard.tsx
│   │   │   ├── MovieModal.tsx
│   │   │   ├── CommentSection.tsx
│   │   │   ├── FeaturedCarousel.tsx
│   │   │   └── SnowEffect.tsx
│   │   ├── pages/         # Páginas da aplicação
│   │   │   ├── Home.tsx
│   │   │   ├── Admin.tsx
│   │   │   └── NotFound.tsx
│   │   ├── lib/           # Configurações
│   │   └── index.css      # Estilos globais
│   └── index.html
├── server/                # Backend tRPC
│   ├── routers.ts        # Rotas da API
│   ├── db.ts             # Helpers do banco
│   └── storage.ts        # Upload de arquivos
├── drizzle/              # Schema do banco
│   └── schema.ts
└── seed-data.mjs         # Dados iniciais

```

## 🗄️ Schema do Banco de Dados

### Tabela `movies`
```typescript
{
  id: number
  title: string
  description: string
  posterUrl: string
  year: number
  duration: number (minutos)
  category: string
  tags: string[] (JSON)
  youtubeUrl?: string
  googleDriveUrl?: string
  watchLinks?: Array<{platform, url}>
  status: 'active' | 'draft' | 'archived'
  featured: 0 | 1
  creatorId: number
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Tabela `series`
```typescript
{
  id: number
  title: string
  description: string
  posterUrl: string
  year: number
  category: string
  tags: string[] (JSON)
  seasons: Array<{
    seasonNumber: number
    episodes: Array<{
      episodeNumber: number
      title: string
      description: string
      duration: number
      youtubeUrl?: string
      googleDriveUrl?: string
    }>
  }>
  status: 'active' | 'draft' | 'archived'
  featured: 0 | 1
  creatorId: number
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Tabela `comments`
```typescript
{
  id: number
  contentType: 'movie' | 'series'
  contentId: number
  userId: number
  userName: string
  rating: number (1-5)
  comment: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

## 🚀 Como Usar

### Acessar o Site
1. Acesse a URL do projeto: `https://3000-icvl7cak5pkuhbrjfe7s8-3f259945.manus.computer`
2. Faça login clicando em "Entrar"
3. Navegue pelos filmes e séries
4. Clique em um filme para assistir e comentar

### Painel Administrativo
1. Faça login com uma conta admin
2. Acesse o menu do usuário no canto superior direito
3. Clique em "Painel Admin"
4. Gerencie filmes, séries e comentários

### Adicionar Novo Filme (Admin)
1. No painel admin, clique em "Adicionar Filme"
2. Preencha os campos:
   - Título, descrição, ano, duração
   - URL do poster (imagem)
   - Categoria e tags
   - URL do YouTube ou Google Drive
3. Marque como "Destaque" se desejar
4. Clique em "Criar"

### Popular Banco de Dados
```bash
cd /home/ubuntu/cinestream
pnpm tsx seed-data.mjs
```

## 📝 Conteúdo Incluído

O site já vem com **10 filmes clássicos** e **6 séries** de domínio público:

**Filmes:**

1. **A Viagem à Lua** (1902) - Ficção Científica
2. **Nosferatu** (1922) - Terror
3. **O Grande Roubo do Trem** (1903) - Western
4. **Metrópolis** (1927) - Ficção Científica
5. **O Gabinete do Dr. Caligari** (1920) - Terror
6. **O Nascimento de uma Nação** (1915) - Drama
7. **Intolerância** (1916) - Drama
8. **O Encouraçado Potemkin** (1925) - Drama
9. **O Cantor de Jazz** (1927) - Musical
10. **Tempos Modernos** (1936) - Comédia

**Séries:**
1. **As Aventuras de Flash Gordon** (1936) - Ficção Científica
2. **As Aventuras de Dick Tracy** (1937) - Ação
3. **Buck Rogers** (1939) - Ficção Científica
4. **The Phantom** (1943) - Aventura
5. **Captain Marvel** (1941) - Super-Herói
6. **The Shadow** (1940) - Mistério

## 🎨 Personalização

### Alterar Cores
Edite o arquivo `client/src/index.css` para modificar as cores do tema:
```css
:root {
  --primary: oklch(0.577 0.245 27.325); /* Vermelho */
  --secondary: oklch(0.8 0.15 85);      /* Dourado */
}
```

### Desativar Neve
Remova o componente `<SnowEffect />` do arquivo `client/src/pages/Home.tsx`

### Alterar Logo
Edite `client/src/const.ts` e atualize a constante `APP_LOGO`

## 📧 Informações de Contato

- **Email**: contato@cinestream.com
- **Instagram**: @cinestream

*Nota: Estes são exemplos. Atualize no arquivo `client/src/components/Footer.tsx`*

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais. Os filmes incluídos são de domínio público.

## 🎉 Créditos

Desenvolvido com ❤️ por CineStream

---

**Versão**: 1.0.0  
**Data**: Novembro 2025  
**Status**: ✅ Completo e Funcional

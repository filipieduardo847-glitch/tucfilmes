# CineStream - TODO

## Banco de Dados e Schema
- [x] Criar schema para filmes (movies)
- [x] Criar schema para séries (series)
- [x] Criar schema para comentários (comments)
- [x] Configurar índices no banco de dados

## Backend (tRPC)
- [x] Criar rotas para CRUD de filmes
- [x] Criar rotas para CRUD de séries
- [x] Criar rotas para CRUD de comentários
- [x] Implementar controle de acesso RBAC (Admin/User)
- [x] Criar rota para busca de filmes/séries
- [x] Criar rota para obter itens em destaque

## Frontend - Componentes Base
- [x] Configurar tema de Natal (cores, animações de neve)
- [x] Criar Navbar com autenticação
- [x] Criar Footer com informações de contato
- [x] Criar componente SearchBar
- [x] Criar componente FeaturedCarousel

## Frontend - Filmes
- [x] Criar componente MovieCard
- [x] Criar componente MovieModal com player
- [x] Implementar suporte para YouTube e Google Drive

## Frontend - Séries
- [x] Criar componente SeriesCard
- [x] Criar componente SeriesModal com episódios
- [x] Implementar player para episódios

## Frontend - Comentários
- [x] Criar componente CommentSection
- [x] Implementar sistema de avaliação por estrelas (1-5)
- [x] Adicionar CRUD de comentários

## Frontend - Painel Admin
- [x] Criar AdminPanel para gerenciar filmes
- [x] Criar SeriesAdminPanel para gerenciar séries
- [x] Criar CommentsAdminPanel para moderar comentários
- [x] Implementar upload de posters

## Funcionalidades Avançadas
- [x] Sistema de busca por título/descrição/tags
- [x] Filtro por categoria
- [x] Tabs para alternar entre Filmes/Séries
- [x] Popular banco de dados com conteúdo de exemplo

## Testes e Qualidade
- [x] Testar autenticação e RBAC
- [x] Testar CRUD de filmes
- [x] Testar CRUD de séries
- [x] Testar sistema de comentários
- [x] Verificar responsividade
- [x] Corrigir erros encontrados

## Entrega
- [x] Criar checkpoint final
- [x] Empacotar arquivos para o usuário

## Novas Funcionalidades Solicitadas
- [x] Implementar chat online em tempo real com Socket.IO
- [x] Corrigir erros ao clicar nos filmes
- [x] Adicionar analytics de visitantes (dashboard com estatísticas)
- [x] Adicionar mais séries ao banco de dados
- [x] Testar todas as novas funcionalidades
- [x] Criar checkpoint final atualizado

## Correções e Melhorias Solicitadas
- [x] Corrigir erro 404 nas rotas /movies e /series
- [x] Implementar notificação por email ao enviar mensagem no chat
- [x] Criar interface admin para adicionar/editar séries
- [x] Criar interface admin para gerenciar temporadas
- [x] Criar interface admin para gerenciar episódios
- [x] Testar todas as correções
- [x] Criar checkpoint final com todas as correções


## Correções Finais para Lançamento
- [x] Corrigir todos os erros de elementos <a> aninhados
- [x] Implementar edição de séries com episódios
- [x] Adicionar upload de capas das séries
- [x] Testar completamente e garantir zero erros
- [x] Criar checkpoint final para lançamento


## Melhorias Solicitadas - Fase 2
- [x] Adicionar campo de Link de Plataforma na interface de séries
- [x] Melhorar exibição de temporadas e episódios
- [x] Melhorar carousel com transição suave (fade in/out)
- [x] Aumentar qualidade das imagens para HD
- [x] Testar todas as melhorias
- [x] Criar checkpoint final


## Fase 3 - Funcionalidades Finais
- [x] Implementar gerenciamento de cookies com banner
- [x] Implementar modo claro e escuro (light/dark theme)
- [x] Implementar sistema de favoritos para filmes/séries
- [x] Implementar lista "Assistir Mais Tarde"
- [x] Preparar código para GitHub Pages
- [x] Testar todas as novas funcionalidades
- [x] Criar checkpoint final


## Fase 8 - Otimização de SEO e Sitemap
- [x] Criar arquivo sitemap.xml com todas as rotas
- [x] Criar arquivo robots.txt
- [x] Testar sitemap e verificar acessibilidade
- [ ] Criar checkpoint final com sitemap


## Fase 9 - Correção de Bugs
- [x] Investigar erro no sistema de comentários
- [x] Corrigir bug ao clicar em comentários
- [x] Testar sistema de comentários completo
- [x] Submeter sitemap ao Google Search Console


## Fase 10 - Painel de Usuário
- [x] Criar tabelas de banco de dados (viewingHistory, savedContent, watchLater)
- [x] Adicionar funções de banco de dados em server/db.ts
- [x] Criar router de painel em server/routers/userPanel.ts
- [x] Criar página de painel em client/src/pages/UserPanel.tsx
- [x] Criar componente VideoPlayer com animação
- [x] Integrar VideoPlayer no MovieModal
- [x] Adicionar rota /panel ao App.tsx
- [x] Adicionar link "Meu Painel" na navbar


## Fase 11 - Filmes Prêmios com Pagamento Pix
- [x] Configurar Stripe para pagamentos
- [x] Adicionar tabelas de banco de dados (premiumMovies, userPremiumAccess, payments)
- [x] Criar routers tRPC para pagamentos e filmes prêmios
- [x] Criar componente de checkout com Stripe
- [x] Criar aba de filmes prêmios no painel
- [x] Implementar desbloqueio automático após pagamento
- [x] Testar fluxo de pagamento completo
- [x] Criar checkpoint final com filmes prêmios


## Fase 12 - Sistema de Saldo e Painel Admin
- [x] Criar tabelas de banco de dados (userBalance, premiumContent, adminApprovals)
- [x] Criar routers tRPC para saldo e gerenciamento de filmes prêmios
- [x] Criar painel admin para adicionar/editar/deletar filmes e séries prêmios
- [x] Criar componente de recarga de saldo
- [x] Implementar sistema de aprovação manual de pagamentos
- [x] Listar pagamentos pendentes no painel admin
- [x] Testar fluxo completo de saldo e aprovação
- [x] Criar checkpoint final com sistema de saldo


## Fase 13 - Painel de Gerenciamento Financeiro
- [x] Criar routers tRPC para relatórios e estatísticas
- [x] Criar painel de gerenciamento financeiro com dashboard
- [x] Adicionar gráficos de receita e crescimento
- [x] Implementar filtros por período e fonte de receita
- [x] Criar relatório de transações detalhado
- [x] Testar painel financeiro completo
- [x] Criar checkpoint final


## Fase 14 - Correções de Funcionalidades
- [ ] Restaurar opção de adicionar filmes normais
- [ ] Corrigir campos de link para filmes prêmios (YouTube/Google Drive)
- [ ] Testar adição de filmes normais e prêmios
- [ ] Criar checkpoint final

## Fase 15 - Novas Funcionalidades Solicitadas
- [ ] Diagnosticar e corrigir bug: filmes prêmios não aparecem após adição
- [ ] Reorganizar painel admin com dois painéis lado a lado (filmes normais e prêmios)
- [ ] Implementar estatísticas: filmes mais assistidos e mais "hypados"
- [ ] Adicionar funcionalidade de foto de perfil para usuários
- [ ] Implementar botões de compartilhamento social (Facebook, WhatsApp, Instagram, Twitter)
- [ ] Adicionar opção de transferência de conta para outra pessoa
- [ ] Testar todas as funcionalidades

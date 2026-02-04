# Instruções para Deploy no GitHub Pages

## Pré-requisitos

- Conta no GitHub
- Git instalado no seu computador
- Node.js e pnpm instalados

## Passo 1: Criar um Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em "New repository"
3. Nome do repositório: `cinestream` (ou outro nome desejado)
4. Descrição: "Plataforma de Streaming de Filmes com Tema de Natal"
5. Selecione "Public"
6. Clique em "Create repository"

## Passo 2: Clonar o Repositório Localmente

```bash
git clone https://github.com/SEU_USUARIO/cinestream.git
cd cinestream
```

## Passo 3: Copiar os Arquivos do Projeto

Copie todos os arquivos do projeto CineStream para a pasta do repositório clonado.

## Passo 4: Instalar Dependências

```bash
pnpm install
```

## Passo 5: Fazer Commit e Push

```bash
git add .
git commit -m "Adicionar CineStream - Plataforma de Filmes com Tema de Natal"
git push origin main
```

## Passo 6: Configurar GitHub Pages

1. Acesse o repositório no GitHub
2. Vá para **Settings** → **Pages**
3. Em "Source", selecione **Deploy from a branch**
4. Em "Branch", selecione **main** e pasta **/root** ou **/docs**
5. Clique em "Save"

## Passo 7: Compilar para Produção

Para criar uma versão otimizada para produção:

```bash
pnpm build
```

Os arquivos compilados estarão na pasta `dist/`.

## Passo 8: Deploy Manual (Opcional)

Se preferir fazer deploy manual:

1. Copie todos os arquivos da pasta `dist/` para a pasta `docs/` (ou crie uma se não existir)
2. Faça commit e push:

```bash
git add .
git commit -m "Deploy versão de produção"
git push origin main
```

## Acesso ao Site

Após configurar GitHub Pages, seu site estará disponível em:
```
https://SEU_USUARIO.github.io/cinestream
```

## Notas Importantes

- O site usa autenticação OAuth que pode não funcionar completamente no GitHub Pages (é uma limitação de segurança)
- Para funcionalidades que requerem backend (chat, comentários), você precisará de um servidor separado
- O site é responsivo e funciona em todos os navegadores modernos
- Os dados de favoritos e "Assistir Depois" são armazenados localmente no navegador

## Troubleshooting

Se o site não aparecer após 10 minutos:

1. Verifique se o branch está correto em Settings → Pages
2. Verifique se há erros de build em Actions
3. Limpe o cache do navegador (Ctrl+Shift+Delete)
4. Aguarde alguns minutos e recarregue a página

## Suporte

Para mais informações sobre GitHub Pages, visite:
https://docs.github.com/en/pages

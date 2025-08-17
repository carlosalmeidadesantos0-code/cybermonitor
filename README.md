# Família Imperial 333 — Stack Cyberpunk

## Rodar local
```bash
npm i
cp .env.example .env   # edite ADMIN_PASS_HASH
# gere um hash para sua senha:
npm run hash -- sua_senha_forte
# copie e cole o hash no .env (ADMIN_PASS_HASH)
npm start
```
Abra: http://localhost:3000

## Estrutura
- Front (HTML/CSS/JS) com efeito Matrix
- Conteúdo em `/public/data` (JSON/HTML)
- API de login segura (`/api/login`) com helmet, rate-limit, slow-down
- Reverse proxy Nginx (opcional) com rate-limit adicional

## Notas de segurança
- Use Cloudflare (modo Under Attack, WAF) em produção.
- Habilite HTTPS (Let's Encrypt) + HSTS no Nginx.
- Ative fail2ban no servidor para bloquear abuso.
- O exemplo de hash no `.env.example` é apenas demonstração: gere o seu.

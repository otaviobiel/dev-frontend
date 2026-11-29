# Musical Riff — Landing Page

Projeto individual de Landing Page em React + TypeScript + Vite, preparado para deploy na Netlify.

## Requisitos

- Node.js 20+
- npm
- Conta Netlify
- Conta SMTP (Gmail com Senha de App ou outro provedor)
- Chaves reCAPTCHA v2 Checkbox (para ativar a proteção anti-robô)

## Executar localmente

```bash
npm install
cp .env.example .env
```

Preencha as variáveis SMTP do `.env`. No Windows PowerShell, copie o arquivo com:

```powershell
Copy-Item .env.example .env
```

Inicie o projeto com Netlify CLI para executar Vite e Functions juntos:

```bash
npx netlify dev
```

Acesse `http://localhost:8888`.

Também é possível rodar apenas o frontend com `npm run dev`, mas o envio de e-mail pela function exige `netlify dev`.

## Configurar e-mail

O destinatário já está definido como `sandro.ramos@prof.unipar.br` no `.env.example`.

Configure no `.env`:

- `SMTP_HOST`: servidor SMTP, por exemplo `smtp.gmail.com`
- `SMTP_PORT`: `587`
- `SMTP_SECURE`: `false`
- `SMTP_USER`: conta que fará o envio
- `SMTP_PASS`: Senha de App do Gmail (não use a senha normal)
- `CONTACT_EMAIL`: `sandro.ramos@prof.unipar.br`
- `ALLOWED_ORIGIN`: `http://localhost:8888` durante o teste local

No Gmail, ative a verificação em duas etapas e gere uma Senha de App em https://myaccount.google.com/apppasswords.

**Importante:** não faça testes de envio para o professor. Teste somente com um endereço seu, trocando temporariamente `CONTACT_EMAIL` no `.env` local. Antes do deploy final, configure `CONTACT_EMAIL=sandro.ramos@prof.unipar.br` nas variáveis de ambiente da Netlify. Não envie e-mails de teste para o destinatário da avaliação.

Nunca envie `.env` ao GitHub. O `.gitignore` já o protege.

## Configurar reCAPTCHA v2

1. Crie uma chave do tipo **reCAPTCHA v2 Checkbox** no Google reCAPTCHA Admin Console.
2. Configure `VITE_RECAPTCHA_SITE_KEY` com a chave pública.
3. Configure `RECAPTCHA_SECRET_KEY` com a chave secreta.
4. Cadastre as duas variáveis também na Netlify e faça novo deploy.

A function valida o token no servidor antes de enviar o e-mail. Se as chaves não forem configuradas, o campo exibe um aviso de configuração e o formulário ainda pode ser usado para desenvolvimento.

## Deploy na Netlify

1. Envie o projeto para um repositório GitHub.
2. Na Netlify, selecione **Add new site > Import an existing project**.
3. Escolha o repositório.
4. Build command: `npm run build`.
5. Publish directory: `dist`.
6. Em **Site configuration > Environment variables**, cadastre as variáveis SMTP e reCAPTCHA.
7. Defina `CONTACT_EMAIL` como `sandro.ramos@prof.unipar.br`.
8. Defina `ALLOWED_ORIGIN` com a URL pública do seu site.
9. Faça o deploy.

O `netlify.toml` já configura `netlify/functions` e o redirecionamento `/api/*`.

## Componentes e desafios do guia contemplados

- Header com menu mobile e controle de overflow com `useEffect`.
- Hero e navegação por âncoras.
- Componente reutilizável `Button`.
- Componente reutilizável `Card`.
- `TestimonialCard` recebe nome, cargo, texto, avatar e quantidade de estrelas por props.
- Seções de soluções, depoimentos, planos, contato e footer.
- Formulário com `fetch`, `async/await`, tratamento de status HTTP e mensagens de retorno.
- Netlify Function com Nodemailer, validação de payload, CORS e códigos HTTP.
- reCAPTCHA v2 Checkbox no frontend e validação do token no backend.
- Favicon e identidade visual Musical Riff.
- Layout responsivo para celular, tablet e desktop.

## Observação sobre o Figma

O material de referência fornecido foi o guia textual da aula; não foi anexado um link ou exportação do layout do Figma. Por isso, esta versão segue a estrutura e os componentes descritos no guia, com identidade visual própria Musical Riff. Ajuste cores, textos e imagens caso o Figma da turma tenha detalhes diferentes.

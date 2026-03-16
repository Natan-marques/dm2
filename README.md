# 🏥 DM2 Onboarding — Guia de Instalação

Site de onboarding para novos colaboradores da Clínica Doutor DM2.

---

## ▶️ Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 16 ou superior
- npm (já vem com o Node)

### Passo a passo

```bash
# 1. Entre na pasta do projeto
cd dm2-onboarding

# 2. Instale as dependências (só na primeira vez)
npm install

# 3. Rode o servidor de desenvolvimento
npm start
```

O site abrirá automaticamente em **http://localhost:3000**

---

## 📦 Gerar versão de produção

```bash
npm run build
```

Os arquivos finais ficam na pasta `/build` — prontos para hospedar em qualquer servidor.

---

## ✏️ Como editar os textos

Abra o arquivo `src/App.js` e edite o array `sections` no topo do arquivo.

Cada seção tem:
- `title` — título principal
- `subtitle` — subtítulo (aparece em teal)
- `content[].heading` — título do card
- `content[].text` — parágrafo do card

Para a seção de equipe, edite `professionals[]`.
Para o fluxo de atendimento, edite `steps[]`.

---

## 🗂 Estrutura do projeto

```
dm2-onboarding/
├── public/
│   └── index.html
├── src/
│   ├── App.js       ← Todo o código do site
│   └── index.js     ← Ponto de entrada
├── package.json
└── README.md
```

# Guia Rápido de Execução - BioPredict

Fala pessoal, segue o passo a passo direto pra rodar a solução completa na máquina de vocês.

O projeto tá dividido em **Frontend** (Dashboard) e **Backend** (API Python). O ideal é rodar em dois terminais separados.

---

## 1. Pré-requisitos
- Node.js (v18 ou superior)
- Python (v3.10 ou superior)

---

## 2. Rodando o Dashboard (Frontend)

Abra o terminal na pasta `BioPredict_Full_Solution/frontend` e rode:

```bash
# Instala as dependências ignorando conflitos de versão chatos
npm install --legacy-peer-deps

# Sobe o servidor local
npx vite
```

Acesse: **http://localhost:3000**

---

## 3. Rodando a API (Backend)

Abra **outro** terminal na pasta `BioPredict_Full_Solution/backend` e rode:

```bash
# Instala as libs do Python
pip install -r requirements.txt

# Inicia o servidor
python -m uvicorn app.main:app --reload
```

Acesse a doc da API: **http://localhost:8000/docs**

---

### Dica de Ouro
Se o `npm install` reclamar de algo, pode rodar de novo que geralmente vai. O `--legacy-peer-deps` é essencial porque estamos usando umas libs de UI que brigam com a versão nova do Vite.

Qualquer B.O. me avisem.


# BioPredict - Solução Completa (Frontend + Backend)

Este pacote contém o código fonte completo da solução BioPredict para o Hackathon Transpetro.

## Estrutura do Projeto

- **/frontend**: Dashboard interativo (React + Vite + Tailwind)
- **/backend**: Motor de cálculo de risco e API (Python + FastAPI)

## Como Executar

### 1. Backend (API & Engine)

O backend é responsável por processar os dados oceanográficos (NASA/Copernicus) e calcular o risco.

```bash
cd backend
pip install -r requirements.txt
python -m app.main
```

A API estará disponível em: `http://localhost:8000`
Documentação Swagger: `http://localhost:8000/docs`

### 2. Frontend (Dashboard)

O dashboard é a interface visual para os operadores.

```bash
cd frontend
npm install
npm run dev
```

O dashboard estará disponível em: `http://localhost:3000`

## Funcionalidades Implementadas

1.  **Monitoramento de Frota**: Visualização de status de risco de todos os navios.
2.  **Simulação de Risco (Nova Análise)**:
    *   Integração simulada com APIs da NASA (SST) e Copernicus (Biomassa).
    *   Cálculo de impacto financeiro (arrasto hidrodinâmico).
    *   Estimativa de emissões de CO2.
3.  **Gestão de Manutenção**: Calendário de intervenções preventivas.
4.  **Relatórios**: Central de documentos de conformidade.

## Tecnologias

*   **Frontend**: React 18, Vite, Tailwind CSS, Shadcn/UI, Recharts.
*   **Backend**: Python 3.11, FastAPI, NumPy, Requests.

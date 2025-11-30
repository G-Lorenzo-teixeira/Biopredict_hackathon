# Análise de Viabilidade e Diferenciais Competitivos - BioPredict

## 1. Qual é a viabilidade da solução?

A viabilidade do **BioPredict** é alta, sustentada por três pilares principais: **Baixo Custo de Infraestrutura**, **Integração Tecnológica** e **Simplicidade Operacional**.

*   **Recursos Técnicos:**
    *   A solução foi construída inteiramente sobre tecnologias **Open Source** robustas e de mercado (Python, Scikit-Learn, React, FastAPI). Isso significa **zero custo com licenças de software** proprietário.
    *   A arquitetura é leve e containerizada (Docker), permitindo que o sistema rode tanto na nuvem (AWS/Azure) quanto em servidores *on-premise* da Transpetro sem necessidade de hardware de supercomputação.
    *   A ingestão de dados utiliza formatos padrão (CSV/Excel/API JSON), facilitando a integração com os sistemas legados já existentes na frota (como o Roda de Leme ou sistemas de ERP).

*   **Recursos Humanos:**
    *   A manutenção do sistema exige competências que já são comuns no mercado de TI atual: desenvolvedores Full-Stack (Javascript/Python) e Cientistas de Dados júnior/pleno. Não há dependência de linguagens obsoletas ou nichadas.
    *   Para o usuário final (operador da Transpetro), a curva de aprendizado é mínima. A interface foi desenhada focando em UX/UI intuitiva, eliminando a necessidade de treinamentos complexos e caros.

---

## 2. Há soluções similares no mercado? Quais?

Sim, o mercado de monitoramento de cascos possui players estabelecidos, principalmente ligados a grandes fabricantes de tintas e revestimentos.

*   **Principais Referências de Mercado:**
    *   **Jotun HullKeeper:** Uma solução robusta, porém fortemente atrelada ao ecossistema de produtos da Jotun.
    *   **Hempel SHAPE:** Focada em eficiência de performance, também vinculada aos serviços da fabricante.
    *   **Nippon Paint / Laridon:** Sistemas que utilizam dados de sensores a bordo para estimar performance.

Nós estudamos essas soluções para entender o estado da arte, mas identificamos uma lacuna crítica: a maioria delas funciona no modelo "Lock-in", ou seja, a ferramenta de monitoramento é um acessório para vender o contrato de fornecimento de tinta.

---

## 3. Quais são os seus diferenciais?

O **BioPredict** se destaca por sua **Independência (Vendor Agnostic)** e sua **Abordagem Híbrida (Física + IA)**.

1.  **Totalmente Agnóstico à Tinta:**
    *   Diferente dos concorrentes citados, nossa solução não tenta vender tinta. O BioPredict funciona para frotas mistas que usam diferentes fornecedores (Jotun, Hempel, AkzoNobel) no mesmo navio ou em navios diferentes. Isso dá à Transpetro o poder de negociar e auditar a performance real de cada fornecedor de forma isenta.

2.  **Métrica Exclusiva: "Integral Térmica":**
    *   Não olhamos apenas para "onde o navio parou". Nosso algoritmo calcula a **Integral Térmica**, cruzando o tempo de parada com a temperatura da água e níveis de nutrientes (clorofila) daquela região específica.
    *   Isso permite diferenciar um navio parado por 10 dias na água fria da Noruega (baixo risco) de um navio parado pelos mesmos 10 dias na água quente de Singapura (risco altíssimo).

3.  **Foco em Decisão Financeira (ROI):**
    *   O sistema não entrega apenas um alerta técnico ("limpar casco"). Ele traduz esse alerta em **Dólares**, mostrando exatamente quanto a empresa está perdendo por dia em combustível extra, facilitando a aprovação de orçamentos de limpeza.

---

## 4. Quais os possíveis impactos?

A aplicação do BioPredict gera impactos diretos em duas frentes críticas para a Transpetro: **Eficiência Financeira** e **Sustentabilidade (ESG)**.

*   **Impacto Econômico (ROI Imediato):**
    *   O custo de combustível (Bunker) representa até 60% do custo operacional de um navio. Um casco com bioincrustação moderada pode aumentar o consumo em até **20-30%**.
    *   Ao antecipar a limpeza em apenas algumas semanas, evitamos o desperdício de centenas de toneladas de combustível. Para uma frota do tamanho da Transpetro, a economia potencial é da ordem de **milhões de dólares anuais**.

*   **Impacto Ambiental e Regulatório (CII/EEXI):**
    *   A Organização Marítima Internacional (IMO) impôs metas rígidas de redução de carbono (CII). Navios ineficientes serão penalizados ou impedidos de operar.
    *   O BioPredict ajuda a manter a frota nas faixas "A" e "B" do ranking CII, garantindo a competitividade da Transpetro no mercado internacional e reforçando o compromisso da empresa com o **Net Zero**.

*   **Impacto Operacional:**
    *   Redução de paradas não programadas e aumento da vida útil do revestimento do casco, otimizando o cronograma de docagens (dry-docking).


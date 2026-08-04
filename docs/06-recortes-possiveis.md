# Recortes Possíveis

Para tornar o projeto viável em uma iniciação científica, é recomendável focar em **um recorte principal**. Abaixo estão opções com descrição, funcionalidades e complexidade.

## 1. Reunificação tutor–animal

**Foco:** Cadastro e busca para reunir tutores com animais perdidos durante calamidades.

| Funcionalidade | Descrição |
|----------------|-----------|
| Cadastro de animal perdido | Foto, espécie, características, local |
| Cadastro de tutor procurando | Contato, animal descrito |
| Busca e match | Algoritmo ou filtros para correspondência |
| Status | Encontrado, em abrigo, reunificado |

**Complexidade:** Média  
**Diferencial:** Responde diretamente à separação tutor–animal nas evacuações

---

## 2. Gestão de abrigos e estoque

**Foco:** Organização de capacidade e recursos (ração, medicamentos, doações) nos abrigos temporários.

| Funcionalidade | Descrição |
|----------------|-----------|
| Cadastro de abrigos | Localização, capacidade, contato |
| Controle de estoque | Entrada/saída de insumos por abrigo |
| Necessidades | Alertas de falta de recursos |
| Distribuição | Visão de onde há excesso ou escassez |

**Complexidade:** Média  
**Diferencial:** Ataca o problema logístico das doações durante as enchentes

---

## 3. Adoção direcionada

**Foco:** Incentivar adoção de animais com menor procura (idosos, pretos, com deficiência).

| Funcionalidade | Descrição |
|----------------|-----------|
| Galeria de adoção | Fotos, perfil, histórico |
| Destaque | Campanhas para animais "menos adotáveis" |
| Filtros | Idade, cor, condição especial |
| Processo de adoção | Formulário, critérios de responsabilidade |

**Complexidade:** Baixa a média  
**Diferencial:** Alinhado à campanha "Adote um Bichinho da Enchente"

---

## 4. Painel de decisão para gestores

**Foco:** Dados agregados para ONGs, voluntários e órgãos públicos.

| Funcionalidade | Descrição |
|----------------|-----------|
| Dashboard | Animais por abrigo, adoções, estoque |
| Mapas | Distribuição geográfica |
| Relatórios | Exportação para tomada de decisão |

**Complexidade:** Alta (depende de integração com outras fontes)  
**Diferencial:** Apoio à coordenação em larga escala

---

## Recomendação para início

Para a **primeira fase** da IC, sugere-se começar com o recorte **3 (Adoção direcionada)** ou **1 (Reunificação)**, por serem mais delimitados e permitirem um MVP demonstrável em poucos meses. O recorte **2** é complementar e pode ser expandido depois.

## Matriz de decisão

| Recorte | Impacto social | Viabilidade técnica | Diferenciação |
|---------|----------------|---------------------|---------------|
| 1. Reunificação | Alto | Média | Alta |
| 2. Gestão de abrigos | Alto | Média | Média |
| 3. Adoção direcionada | Médio-alto | Alta | Média |
| 4. Painel de decisão | Alto | Baixa | Alta |

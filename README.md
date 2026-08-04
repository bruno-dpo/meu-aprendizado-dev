# Abrigo RS — Sistema de Proteção Animal

Protótipo de plataforma digital para gestão de animais domésticos em situações de vulnerabilidade, desenvolvido como parte de iniciação científica sobre o uso de tecnologias digitais para o bem-estar animal.

## Contexto

Em maio de 2024, as enchentes que atingiram o Rio Grande do Sul provocaram impactos significativos para milhares de animais domésticos. Muitos foram separados de seus tutores, encaminhados para abrigos temporários ou abandonados. Este sistema propõe uma solução digital para os principais desafios identificados nesse cenário.

## Funcionalidades

| Módulo | Descrição |
|---|---|
| **Dashboard** | Visão geral com estatísticas, alertas de recursos críticos e gráficos de ocupação |
| **Animais Resgatados** | Cadastro, busca e gestão de status de animais com filtros por espécie e situação |
| **Adoção** | Vitrine de animais disponíveis com destaque para animais com menor procura (idosos, pelagem preta, com deficiência) |
| **Reunificação** | Registro de casos de tutores buscando animais e animais encontrados |
| **Abrigos** | Gestão de abrigos com controle de capacidade e ocupação |
| **Recursos** | Controle de estoque e registro de doações por abrigo |

## Problema Abordado

- Gerenciamento de informações sobre animais resgatados  
- Localização de tutores e reunificação família-animal  
- Organização e controle de recursos nos abrigos  
- Incentivo à adoção de animais com menor procura (idosos, pretos e com deficiência)  
- Logística de doações e suprimentos  

## Tecnologias

- **React 19** + **TypeScript** — interface declarativa e tipagem estática
- **Vite 8** — bundler moderno para desenvolvimento ágil
- **Tailwind CSS 4** — estilização utilitária
- **React Router 7** — navegação entre módulos
- **Recharts** — gráficos de ocupação e status
- **Lucide React** — ícones
- **localStorage** — persistência de dados no protótipo

## Instalação e execução

```bash
npm install
npm run dev
```

O sistema estará disponível em `http://localhost:5173`.

## Estrutura do Projeto

```
src/
  types/          # Modelos de dados (Animal, Abrigo, Recurso, Doação, Reunificação)
  data/           # Dados de exemplo representando o cenário real
  hooks/          # Gerenciamento de estado com persistência local
  components/     # Componentes reutilizáveis (cards, modais, badges)
  pages/          # Páginas da aplicação
```

## Status

Protótipo funcional com dados de demonstração. Os dados são persistidos localmente no navegador via `localStorage`. A etapa seguinte do projeto prevê integração com back-end e banco de dados reais.

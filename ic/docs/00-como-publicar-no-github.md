# Como publicar no GitHub

O projeto de IC está na pasta `ic/` deste repositório.

## Repositório

**https://github.com/bruno-dpo/trabalho**

## Se o push automático não funcionou

Rode estes comandos no seu computador (onde você está logado no GitHub como `bruno-dpo`):

```bash
# 1. Clone o repositório trabalho (se ainda não tiver)
git clone https://github.com/bruno-dpo/trabalho.git
cd trabalho

# 2. Baixe o conteúdo do projeto de IC
git remote add ic-temp https://github.com/bruno-dpo/meu-aprendizado-dev.git
git fetch ic-temp cursor/ic-trabalho-60e5

# 3. Integre o conteúdo
git merge ic-temp/cursor/ic-trabalho-60e5 -m "Adiciona projeto de IC na pasta ic/"

# 4. Envie para o GitHub
git push origin main

# 5. Limpe o remote temporário
git remote remove ic-temp
```

## Estrutura após o push

```
trabalho/
├── README.md           # Índice dos projetos
├── APRESENTACAO.md     # Material Playwright (já existia)
└── ic/                 # Projeto de Iniciação Científica
    ├── README.md
    ├── docs/
    └── src/
```

## Atualizações futuras

Depois do primeiro push, edite os arquivos em `ic/` e rode:

```bash
git add .
git commit -m "sua mensagem"
git push origin main
```

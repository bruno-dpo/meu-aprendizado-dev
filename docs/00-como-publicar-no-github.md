# Como publicar neste repositório

O repositório **https://github.com/bruno-dpo/IC** ainda precisa ser criado no GitHub antes do primeiro push.

## Passo 1 — Criar o repositório no GitHub

1. Acesse https://github.com/new
2. **Repository name:** `IC`
3. **Description:** Iniciação Científica - Bem-estar animal em situações de vulnerabilidade
4. Deixe **público** ou privado, conforme preferir
5. **Não** marque "Add a README" (já temos um localmente)
6. Clique em **Create repository**

## Passo 2 — Enviar o código

No terminal, na pasta do projeto:

```bash
git remote add ic https://github.com/bruno-dpo/IC.git
# Se o remote 'ic' já existir, use: git remote set-url ic https://github.com/bruno-dpo/IC.git

git push -u ic main
```

## Conteúdo incluído

- `README.md` — visão geral do projeto
- `docs/` — documentação acadêmica (contextualização, problema, escopo, objetivos, metodologia, recortes, próximos passos)
- `src/` — pasta reservada para o protótipo (futuro)

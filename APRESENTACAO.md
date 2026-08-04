# Testes E2E com Playwright

## Informações gerais

- **Duração estimada:** 6 a 7 minutos
- **Integrantes:** Bruno, Integrante 2, Integrante 3 e Integrante 4
- **Tema:** Testes E2E com Playwright
- **Exemplo prático:** Login no SauceDemo

---

## Slide 1 — Título

### Conteúdo do slide

**Testes E2E com Playwright**

Como automatizar uma jornada completa no navegador

- Bruno
- Integrante 2
- Integrante 3
- Integrante 4

### Fala — Bruno

> Boa tarde. Nosso grupo vai apresentar os testes E2E com Playwright. Vamos explicar o que é um teste de ponta a ponta, como o Playwright simula uma jornada no navegador e como funcionam os comandos `goto`, `fill`, `click` e `toBeVisible`. Também mostraremos um exemplo prático de login e as principais vantagens e limitações desse tipo de teste.

---

## Slide 2 — O que é um teste E2E?

### Conteúdo do slide

**E2E = End-to-End = De ponta a ponta**

Jornada do usuário:

**Acessar → Preencher → Clicar → Verificar**

- Testa um fluxo completo
- Simula uma situação real
- Verifica diferentes partes trabalhando juntas

Exemplos: login, cadastro, compra e recuperação de senha.

### Fala — Bruno

> E2E significa End-to-End, ou teste de ponta a ponta. Seu objetivo é verificar uma jornada completa do usuário, desde a primeira ação até o resultado final.
>
> Por exemplo, em um login, o teste abre o site, preenche o usuário e a senha, clica no botão e confirma se a página correta apareceu.
>
> Essa jornada pode envolver a interface, o servidor, a autenticação e o banco de dados. Portanto, o teste E2E não verifica apenas uma função isolada. Ele verifica se as diferentes partes do sistema funcionam juntas.
>
> Outros exemplos de jornadas E2E são criar uma conta, finalizar uma compra e recuperar uma senha.

### Transição

> Para automatizar essas jornadas, podemos utilizar o Playwright.

---

## Slide 3 — O que é Playwright?

### Conteúdo do slide

**Playwright**

- Ferramenta de testes para aplicações web
- Automatiza ações no navegador
- Simula o comportamento do usuário
- Suporta Chromium, Firefox e WebKit
- Possui espera automática e relatórios

### Fala — Integrante 2

> Playwright é uma ferramenta de automação voltada principalmente para testes de aplicações web. Por meio de código, ele controla o navegador e simula ações próximas daquelas realizadas por um usuário.
>
> Ele pode acessar páginas, preencher formulários, clicar em botões e verificar os resultados apresentados na tela.
>
> O Playwright também permite executar testes em Chromium, Firefox e WebKit. Além disso, possui espera automática. Isso significa que, antes de realizar algumas ações, ele verifica se o elemento está pronto para receber a interação.
>
> O Playwright não substitui os testes unitários e de integração. Ele complementa esses testes ao verificar o funcionamento do sistema completo.

---

## Slide 4 — Exemplo prático: login

### Conteúdo do slide

**Cenário:** login no SauceDemo

1. Acessar a loja
2. Preencher usuário
3. Preencher senha
4. Clicar em “Login”
5. Confirmar a página de produtos

```typescript
await page.goto('https://www.saucedemo.com/');

await page.getByPlaceholder('Username')
  .fill('standard_user');

await page.getByPlaceholder('Password')
  .fill('secret_sauce');
```

### Fala — Integrante 2

> Nosso exemplo utiliza o SauceDemo, uma loja virtual pública criada para demonstrações e testes.
>
> O primeiro comando é `goto`. Ele faz o navegador acessar o endereço informado, como quando digitamos uma URL na barra do navegador.
>
> Depois utilizamos o comando `fill`, que preenche um campo. Nesse exemplo, o primeiro `fill` informa o usuário e o segundo informa a senha.
>
> Antes de preencher, o Playwright precisa localizar cada campo. Para isso, utilizamos o placeholder “Username” e o placeholder “Password”.
>
> A palavra `await` faz o teste aguardar a conclusão de cada operação antes de continuar.

### Transição

> Depois de preencher os dados, precisamos enviar o formulário e verificar o resultado.

---

## Slide 5 — `click` e `toBeVisible`

### Conteúdo do slide

```typescript
await page.getByRole(
  'button',
  { name: 'Login' }
).click();

await expect(page).toHaveURL(/inventory\.html/);

await expect(
  page.getByText('Products', { exact: true })
).toBeVisible();
```

**Ação:** `click`

**Verificação:** `toBeVisible`

### Fala — Integrante 3

> Depois de preencher as credenciais, usamos o comando `click` para clicar no botão de login.
>
> Entretanto, apenas clicar não comprova que o login funcionou. Também precisamos verificar o resultado esperado.
>
> Primeiro, o código confirma se o endereço mudou para a página de inventário. Depois, `toBeVisible` verifica se o texto “Products” está visível.
>
> É importante diferenciar uma ação de uma verificação. `click` realiza uma ação, enquanto `toBeVisible` é uma asserção, ou seja, confirma se o resultado obtido corresponde ao esperado.
>
> Se a página de produtos aparecer, o teste passa. Se não aparecer dentro do tempo permitido, o teste falha e o Playwright apresenta o ponto em que o problema aconteceu.

---

## Slide 6 — Como o Playwright encontra elementos?

### Conteúdo do slide

**Locators**

```typescript
getByPlaceholder('Username')
getByRole('button', { name: 'Login' })
getByText('Products')
```

Antes de clicar, o Playwright verifica se o elemento está:

- visível;
- estável;
- habilitado;
- pronto para interação.

### Fala — Integrante 3

> Para interagir com a página, o Playwright utiliza locators. Um locator é uma forma de encontrar determinado elemento.
>
> Podemos localizar um elemento pelo placeholder, pela função que ele exerce ou pelo texto apresentado ao usuário.
>
> Antes de executar um clique, o Playwright realiza verificações automáticas. Ele observa se o elemento está visível, estável, habilitado e pronto para receber a interação.
>
> Essas verificações reduzem falhas causadas por elementos que ainda não terminaram de carregar. Porém, elas não eliminam todos os possíveis problemas de ambiente, rede ou dados.

---

## Slide 7 — Importância, vantagem e limitação

### Conteúdo do slide

### Por que utilizar?

- Encontra falhas entre diferentes partes
- Valida jornadas importantes
- Reproduz a experiência do usuário

### Principal vantagem

**Realismo**

### Principal limitação

**Execução mais lenta**

Outras limitações: manutenção e dependência do ambiente.

### Fala — Integrante 4

> Os testes E2E são importantes porque podem encontrar problemas que não aparecem quando cada parte é testada separadamente.
>
> Por exemplo, o formulário pode funcionar e o servidor também, mas pode existir uma falha na comunicação entre eles. O teste E2E percorre o fluxo completo e pode identificar esse tipo de problema.
>
> Sua principal vantagem é o realismo, porque ele reproduz uma jornada próxima da experiência do usuário.
>
> Sua principal limitação é a velocidade. Como precisa abrir o navegador, carregar páginas e realizar diversas ações, um teste E2E costuma ser mais lento que um teste unitário.
>
> Ele também pode exigir manutenção quando a interface muda e pode depender da rede, do servidor e dos dados utilizados. Por isso, normalmente priorizamos jornadas importantes, como login, cadastro e pagamento.

---

## Slide 8 — Comparação entre os testes

### Conteúdo do slide

**Teste unitário**

Uma pequena unidade isolada

↓

**Teste de integração**

Comunicação entre algumas partes

↓

**Teste E2E**

Jornada completa pelo sistema

**Eles se complementam.**

### Fala — Integrante 4

> O teste unitário verifica uma pequena parte isoladamente, como uma função que valida uma senha.
>
> O teste de integração verifica a comunicação entre algumas partes, como a aplicação e o serviço de autenticação.
>
> Já o teste E2E abre o site, informa a senha, realiza o login e verifica a página final.
>
> Portanto, esses testes não competem entre si. Eles possuem objetivos diferentes e devem ser utilizados em conjunto.

---

## Slide 9 — Conclusão

### Conteúdo do slide

**Playwright como um “robô” no navegador**

- `goto`: acessa
- `fill`: preenche
- `click`: interage
- `toBeVisible`: verifica

**Resultado:** mais confiança nas jornadas importantes.

### Fala — Bruno

> Para concluir, podemos entender o Playwright como um robô que executa a jornada do usuário no navegador.
>
> Com `goto`, ele acessa a página; com `fill`, preenche os campos; com `click`, realiza uma ação; e com `toBeVisible`, confirma o resultado.
>
> Embora os testes E2E sejam mais lentos, eles oferecem uma visão realista do sistema e aumentam a confiança de que as principais jornadas funcionarão para o usuário final.

---

## Slide 10 — Referências

### Conteúdo do slide

- IBM — *What is End-to-End Testing?*  
  https://www.ibm.com/think/topics/end-to-end-testing
- Playwright — *Installation*  
  https://playwright.dev/docs/intro
- Playwright — *Writing Tests*  
  https://playwright.dev/docs/writing-tests
- Playwright — *Locators*  
  https://playwright.dev/docs/locators
- Playwright — *Auto-waiting*  
  https://playwright.dev/docs/actionability
- Playwright — *Browsers*  
  https://playwright.dev/docs/browsers
- SauceDemo  
  https://www.saucedemo.com/

Esse slide pode permanecer visível no encerramento e não precisa ser explicado.

---

## Código completo do exemplo

```typescript
import { test, expect } from '@playwright/test';

test('usuário realiza login com dados válidos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();
});
```

## Checklist antes da apresentação

- Ensaiar com cronômetro e permanecer entre 5 e 8 minutos.
- Confirmar que todos os integrantes compreendem o exemplo completo.
- Evitar apenas ler o conteúdo dos slides.
- Explicar o código em linguagem simples.
- Destacar que `click` é uma ação e `toBeVisible` é uma verificação.
- Testar o acesso ao SauceDemo antes da apresentação.
- Manter uma cópia do código disponível caso a internet não funcione.

# Atividade EAD — Leitura do livro *Eletricidade* (capítulos 1 a 4)

**Aluno:** Bruno Menezes  
**Disciplina:** Eletricidade  
**Atividade:** Leitura e resolução das autoatividades — Tópicos 1 a 4 (Unidade 1)  
**Referência principal:** PERUZZO, Lucile Cecília. *Eletricidade*. Indaial: UNIASSELVI, 2016.

> Este material reúne um resumo da leitura e a resolução passo a passo das autoatividades.  
> Nas questões com figura no livro, copie o desenho do PDF original para a entrega.  
> Se o seu PDF da atividade tiver enunciados diferentes, use a Parte 2 como modelo de cálculo e ajuste os números.

---

## Parte 1 — Resumo da leitura

### Tópico 1 — Conceitos fundamentais

A eletricidade começa no átomo. O núcleo tem prótons (carga positiva) e nêutrons (sem carga). Ao redor, na eletrosfera, ficam os elétrons (carga negativa). Os elétrons da última camada, chamados de valência, podem se soltar e se tornar elétrons livres. Esse movimento ordenado de cargas é o que chamamos de corrente elétrica.

A unidade de carga no SI é o coulomb (C). Cargas de mesmo sinal se repelem; cargas de sinais opostos se atraem.

Os materiais se dividem em três grupos:

| Tipo | Comportamento | Exemplos |
| --- | --- | --- |
| Condutor | Muitos elétrons livres; deixa a corrente passar com facilidade | Cobre, prata, ouro, alumínio, chumbo |
| Isolante | Quase não tem elétrons livres; impede a corrente | Vidro, borracha, mica, papel |
| Semicondutor | Condutividade intermediária; base da eletrônica | Silício, germânio |

**Grandezas principais**

| Grandeza | Símbolo | Unidade | Ideia |
| --- | --- | --- | --- |
| Carga | \(Q\) | coulomb (C) | Quantidade de eletricidade |
| Tensão | \(V\) ou \(U\) | volt (V) | “Pressão” que empurra os elétrons |
| Corrente | \(I\) | ampère (A) | Fluxo de carga no tempo |
| Potência | \(P\) | watt (W) | Energia por unidade de tempo |
| Energia | \(E\) ou \(W\) | joule (J) ou kWh | Capacidade de realizar trabalho |

Relações usadas o tempo todo:

\[
I = \frac{Q}{t} \qquad P = \frac{E}{t} \qquad P = V \cdot I \qquad E = P \cdot t
\]

A corrente contínua (CC) tem sentido constante. A corrente alternada (CA) muda de sentido periodicamente — é a que chega nas residências. O sentido real da corrente é o dos elétrons (do negativo para o positivo). O sentido convencional, usado nos cálculos, vai do positivo para o negativo.

### Tópico 2 — Resistência elétrica

Resistência é a oposição do material à passagem da corrente. Unidade: ohm (\(\Omega\)).

A **1ª Lei de Ohm** diz que, em um condutor ôhmico a temperatura constante, a corrente é proporcional à tensão e inversamente proporcional à resistência:

\[
V = R \cdot I \qquad R = \frac{V}{I} \qquad I = \frac{V}{R}
\]

A resistência de um fio também depende do material e das dimensões (**2ª Lei de Ohm**):

\[
R = \rho \cdot \frac{L}{A}
\]

onde \(\rho\) é a resistividade (\(\Omega \cdot m\)), \(L\) é o comprimento (m) e \(A\) é a área da seção transversal (m²). Para um fio circular:

\[
A = \pi \left(\frac{d}{2}\right)^2
\]

Quanto maior o comprimento, maior a resistência. Quanto maior a bitola (área), menor a resistência.

A potência dissipada no resistor (efeito Joule) pode ser escrita de três formas:

\[
P = V \cdot I = I^{2} R = \frac{V^{2}}{R}
\]

A **condutância** \(G\) é o inverso da resistência: \(G = 1/R\), medida em siemens (S). Resistores são os componentes usados para limitar corrente, dividir tensão ou servir de carga.

### Tópico 3 — Circuitos elétricos

Um circuito precisa de fonte, condutores, carga e, na prática, algum dispositivo de controle (chave, disjuntor, fusível).

**Série:** um único caminho. A corrente é a mesma em todos os elementos. As tensões se somam.

\[
R_T = R_1 + R_2 + \cdots + R_N \qquad I = \frac{V_T}{R_T} \qquad V_n = I \cdot R_n
\]

**Paralelo:** os resistores compartilham os mesmos dois nós. A tensão é a mesma em todos. As correntes se somam.

\[
\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_N}
\]

Para \(N\) resistores iguais em paralelo: \(R_T = R/N\).

**Misto:** junta trechos em série e em paralelo. Não existe uma fórmula única. A estratégia é reduzir o circuito por etapas: primeiro os paralelos internos, depois as séries, até sobrar uma resistência equivalente.

### Tópico 4 — Geração, transmissão e distribuição

Energia não se cria nem se destrói: só se transforma. Gerar eletricidade é converter outra forma de energia em energia elétrica, em duas etapas:

1. Uma **máquina primária** (turbina hidráulica, a vapor, eólica etc.) produz rotação.
2. Um **gerador** acoplado a essa máquina transforma a rotação em eletricidade.

Três formas clássicas:

- **Hidrelétrica:** a água do reservatório desce, gira a turbina e aciona o gerador. No Brasil, ainda é a base da matriz elétrica.
- **Termoelétrica:** a queima de combustível (carvão, gás, biomassa) ferve água; o vapor gira a turbina.
- **Nuclear:** a fissão do urânio (ou outro combustível) fornece o calor no lugar da caldeira. O restante (turbina, gerador, condensador) é parecido com a térmica.

O caminho até a tomada é:

**geração → transmissão → subtransmissão → distribuição → consumidor**

Nas linhas de transmissão a tensão sobe (centenas de kV) para reduzir perdas. Nas subestações a tensão é rebaixada. Na rede de distribuição urbana aparece a média tensão (cerca de 2,3 kV a 44 kV) e, mais abaixo no mesmo poste, a baixa tensão (110 V a 440 V) que alimenta casas e pequenos comércios.

---

## Parte 2 — Autoatividades resolvidas

Constantes usadas: carga elementar \(e = 1,6 \times 10^{-19}\,C\).

### Tópico 1

#### 1) Corrente para acumular 30 C em 6 s

\[
I = \frac{Q}{t} = \frac{30}{6} = 5\,\text{A}
\]

**Resposta: 5 A**

#### 2) Unidade de corrente

A unidade de corrente no SI é o ampère.

**Resposta: (b) ampères**

#### 3) Unidade de tensão

Tensão é medida em volts. Watt é potência; ampère é corrente; joule por segundo também é potência (\(1\,W = 1\,J/s\)).

**Resposta: (c) volts**

#### 4) Classificação dos materiais

| Item | Material | Classe |
| --- | --- | --- |
| a | ouro | **C** — condutor |
| b | vidro | **I** — isolante |
| c | germânio | **S** — semicondutor |
| d | prata | **C** — condutor |
| e | borracha | **I** — isolante |
| f | mica | **I** — isolante |
| g | chumbo | **C** — condutor |
| h | cobre | **C** — condutor |
| i | papel | **I** — isolante |

#### 5) Corrente de 15 mA durante 70 s

Primeiro converte-se a corrente: \(15\,mA = 0,015\,A\).

**a) Carga**

\[
Q = I \cdot t = 0,015 \times 70 = 1,05\,\text{C}
\]

**b) Número de elétrons**

\[
N = \frac{Q}{e} = \frac{1,05}{1,6 \times 10^{-19}} = 6,5625 \times 10^{18}
\]

**Resposta:** \(Q = 1,05\,C\) e \(N = 6,56 \times 10^{18}\) elétrons.

#### 6) \(3,12 \times 10^{18}\) elétrons em 2 min 5 s

\[
t = 2 \times 60 + 5 = 125\,\text{s}
\]

\[
Q = N \cdot e = 3,12 \times 10^{18} \times 1,6 \times 10^{-19} = 0,4992\,\text{C}
\]

\[
I = \frac{Q}{t} = \frac{0,4992}{125} = 0,0039936\,\text{A} \approx 0,004\,\text{A}
\]

**Resposta: \(I \approx 0,004\,A\) (4 mA)**

#### 7) 32,5 C em 15 s

\[
I = \frac{32,5}{15} = 2,166\ldots \approx 2,17\,\text{A}
\]

O gabarito do livro arredonda para **2,16 A**.

---

### Tópico 2

#### 1) Resistor que limita 5 A em uma bateria de 30 V

Pela Lei de Ohm:

\[
R = \frac{V}{I} = \frac{30}{5} = 6\,\Omega
\]

**Resposta: \(6\,\Omega\)**

*(Cole a figura do livro na entrega.)*

#### 2) Lâmpada de 40 W em 220 V

\[
I = \frac{P}{V} = \frac{40}{220} = 0,1818\ldots \approx 0,182\,\text{A}
\]

**Resposta: \(I = 0,182\,A\)**

#### 3) Cabo de cobre — \(d = 3,26\,mm\), \(L = 200\,m\), \(\rho = 1,72 \times 10^{-8}\,\Omega \cdot m\)

\[
d = 3,26 \times 10^{-3}\,m \qquad A = \pi \left(\frac{d}{2}\right)^2 = 8,347 \times 10^{-6}\,m^{2}
\]

\[
R = \rho \frac{L}{A} = \frac{1,72 \times 10^{-8} \times 200}{8,347 \times 10^{-6}} = 0,412\,\Omega
\]

**Resposta: \(0,412\,\Omega\)**

#### 4) Bobina de alumínio — \(d = 7,64\,mm\), \(L = 600\,m\), \(\rho = 2,82 \times 10^{-8}\,\Omega \cdot m\)

\[
A = \pi \left(\frac{7,64 \times 10^{-3}}{2}\right)^2 = 4,584 \times 10^{-5}\,m^{2}
\]

\[
R = \frac{2,82 \times 10^{-8} \times 600}{4,584 \times 10^{-5}} = 0,369\,\Omega \approx 0,37\,\Omega
\]

**Resposta: \(0,37\,\Omega\)**

#### 5) Comprimento de um cabo de cobre com \(d = 3,76\,mm\) e \(R = 1000\,\Omega\)

\[
A = \pi \left(\frac{3,76 \times 10^{-3}}{2}\right)^2 = 1,110 \times 10^{-5}\,m^{2}
\]

\[
L = \frac{R \cdot A}{\rho} = \frac{1000 \times 1,110 \times 10^{-5}}{1,72 \times 10^{-8}} = 6,456 \times 10^{5}\,m
\]

**Resposta: \(L \approx 645\,560\,m\) (cerca de 645,6 km)**

O valor é grande porque 1000 Ω é uma resistência altíssima para um cabo de cobre dessa bitola. O exercício é teórico, para treinar a fórmula.

#### 6) Distância entre o transformador e a residência

Dados impressos no livro: \(d = 7,51\,mm\), \(R = 102{,}975\,\Omega\), \(\rho_{Al} = 2,82 \times 10^{-8}\,\Omega \cdot m\).

\[
A = \pi \left(\frac{7,51 \times 10^{-3}}{2}\right)^2 = 4,430 \times 10^{-5}\,m^{2}
\]

\[
L = \frac{102{,}975 \times 4,430 \times 10^{-5}}{2,82 \times 10^{-8}} \approx 1,618 \times 10^{5}\,m = 161{,}8\,\text{km}
\]

Para um ramal residencial esse comprimento não é realista. Se a resistência pretendida for \(0{,}102975\,\Omega\) (erro comum de casa decimal no enunciado), o resultado cai para **161,8 m**, que é uma distância típica entre transformador e casa.

**Sugestão de entrega:** mostre a conta com os dados do livro (\(L \approx 161{,}8\,km\)) e, em uma linha, comente a interpretação de 161,8 m.

---

### Tópico 3

#### 1) Quatro resistores em paralelo: 20 Ω, 30 Ω, 15 Ω e 25 Ω

O enunciado diz “três”, mas lista quatro valores. Usa-se a lista completa.

\[
\frac{1}{R_{eq}} = \frac{1}{20} + \frac{1}{30} + \frac{1}{15} + \frac{1}{25} = 0{,}05 + 0{,}0333 + 0{,}0667 + 0{,}04 = 0{,}19
\]

\[
R_{eq} = \frac{1}{0{,}19} \approx 5{,}26\,\Omega
\]

**Resposta: (a) 5,26**

#### 2) Circuito em série da figura

*(Cole a figura do livro.)*

Método, válido para qualquer série:

1. \(R_T = R_1 + R_2 + R_3 + R_4\)
2. \(I = V_T / R_T\)
3. \(V_n = I \cdot R_n\) para cada resistor
4. \(P_T = V_T \cdot I\) (ou a soma \(I^{2}R_n\))

O gabarito oficial indica **\(R_T = 46\,\Omega\)**. A corrente, as tensões e a potência saem dos valores de \(R_1\)–\(R_4\) e da fonte desenhados na figura do seu PDF.

#### 3) Resistência total entre A e B (quatro resistores da figura)

*(Cole a figura.)*

Some ou reduza conforme a ligação (série, paralelo ou mista).

**Resposta oficial: \(R_{AB} = 350\,\Omega\)**

#### 4) Resistência equivalente entre A e B

*(Cole a figura.)*

Reduza o circuito por etapas até sobrar um único resistor entre A e B.

**Resposta oficial: \(R_{AB} = 8{,}57\,\Omega\)**

#### 5) Quatro resistores em série

\[
R_T = 7{,}6 + 47 + 25 + 32 = 111{,}6\,\text{k}\Omega
\]

**Resposta: \(111{,}6\,k\Omega\)**

#### 6) Três resistores em série em 220 V

Dados:

- \(V_1 + V_2 = 100\,V\)
- \(V_2 + V_3 = 150\,V\)
- \(V_1 + V_2 + V_3 = 220\,V\)
- \(R_T = 12\,\Omega\)

Daí:

\[
V_3 = 220 - 100 = 120\,V
\]
\[
V_1 = 220 - 150 = 70\,V
\]
\[
V_2 = 100 - 70 = 30\,V
\]

A corrente é a mesma em série:

\[
I = \frac{220}{12} = 18{,}333\,\text{A}
\]

\[
R_1 = \frac{70}{18{,}333} = 3{,}82\,\Omega \qquad
R_2 = \frac{30}{18{,}333} = 1{,}64\,\Omega \qquad
R_3 = \frac{120}{18{,}333} = 6{,}55\,\Omega
\]

Conferência: \(3{,}82 + 1{,}64 + 6{,}55 = 12{,}01\,\Omega \approx 12\,\Omega\).

**Resposta: \(R_1 = 3{,}82\,\Omega\), \(R_2 = 1{,}64\,\Omega\), \(R_3 = 6{,}55\,\Omega\)**

#### 7) Tensão \(V_{ab}\) do circuito da figura

*(Cole a figura.)*

Caminho usual: achar a resistência equivalente, a corrente da fonte e depois a diferença de potencial entre os nós *a* e *b* (Lei de Ohm + queda de tensão no caminho escolhido).

**Resposta oficial: \(V_{ab} = 7{,}98\,V \approx 8\,V\)**

---

### Tópico 4

#### 1) Estrutura básica de um sistema elétrico

A estrutura básica tem quatro blocos:

1. **Geração** — usina (hidráulica, térmica, nuclear ou renovável) com máquina primária e gerador.
2. **Transmissão** — linhas de alta tensão que levam a energia das usinas, em geral distantes, até as regiões de consumo.
3. **Subtransmissão** — etapa intermediária, com tensão menor que a transmissão, alimentando cidades ou grandes indústrias.
4. **Distribuição** — redes de média e baixa tensão, postes, transformadores e ramais que entregam a energia ao consumidor final.

Entre esses blocos existem transformadores (elevadores na saída da usina e rebaixadores nas subestações), além de sistemas de comando e proteção.

#### 2) Classificação das tensões nas linhas de transmissão

| Sigla | Denominação | Valores típicos de tensão de linha |
| --- | --- | --- |
| LV | Baixa tensão | < 600 V |
| MV | Média tensão | 13,8 kV; 23 kV; 34,5 kV; 69 kV |
| HV | Alta tensão | 115 kV; 138 kV; 230 kV |
| EHV | Extra-alta tensão | 345 kV; 440 kV; 500 kV; 600 kV; 765 kV |
| UHV | Ultra-alta tensão | 1100 kV |

Fonte da tabela: Leão (2009), reproduzida no livro da disciplina.

#### 3) Principais componentes de uma central hidrelétrica

- **Reservatório** — armazena a água e garante queda (energia potencial).
- **Tomada d’água / comporta (tubo de adução)** — controla e conduz a água até a turbina.
- **Turbina** — converte a energia da água em rotação (máquina primária).
- **Gerador** — acoplado à turbina, transforma a rotação em energia elétrica.

Completam a usina a casa de força, o transformador elevador e o sistema de controle e proteção.

#### 4) Três formas de geração: o que há em comum e o que muda

**Em comum:** as três transformam outra energia em eletricidade pelo mesmo encadeamento — uma máquina primária gira e um gerador produz tensão. Nas térmicas e nas nucleares ainda aparece o ciclo água–vapor–turbina–condensador–bomba.

**Diferenças**

| Forma | Fonte do movimento | Particularidade |
| --- | --- | --- |
| Hidráulica | Queda d’água de um rio ou reservatório | Não queima combustível; depende do regime hidrológico |
| Termoelétrica | Queima de carvão, gás, óleo ou biomassa | Usa caldeira; emite gases e depende de combustível |
| Nuclear | Calor da fissão (urânio, plutônio) | Troca a caldeira por um reator; o restante é parecido com a térmica |

#### 5) Matriz brasileira, tendências e uma ideia própria

No Brasil, a geração elétrica ainda é liderada pelas **hidrelétricas**, com participação crescente de eólica, solar e biomassa (bagaço de cana, por exemplo). Termelétricas entram principalmente para complementar o sistema em períodos secos.

No mundo, a tendência é ampliar fontes de baixa emissão (eólica, solar, hidrogênio de origem renovável) e, em vários países, manter ou retomar a nuclear como energia de base. Ao mesmo tempo, cresce o armazenamento em baterias e a digitalização das redes.

Uma ideia prática para o Brasil é **combinar solar em telhados e em usinas com baterias no próprio alimentador de distribuição**. Isso reduz o uso de térmicas caras no horário de pico da noite, alivia as linhas de transmissão de longa distância e aproveita o alto potencial solar do país sem depender só de grandes hidrelétricas.

#### 6) Tensões médias das redes de distribuição (Abradee)

As redes de distribuição se dividem em:

- **Média tensão (rede primária):** entre **2,3 kV e 44 kV**. São os três condutores no alto do poste, sustentados pela cruzeta.
- **Baixa tensão (rede secundária):** entre **110 V e 440 V**. Fica mais abaixo no mesmo poste e alimenta residências e pequenos comércios pelos ramais de ligação.

Grandes comércios e indústrias de médio porte costumam se ligar em média tensão e transformar internamente.

---

## Parte 3 — Folha de fórmulas (para a prova e para a entrega)

\[
I = \frac{Q}{t} \qquad Q = N \cdot e \qquad e = 1,6 \times 10^{-19}\,C
\]

\[
V = R I \qquad P = V I = I^{2} R = \frac{V^{2}}{R} \qquad E = P t
\]

\[
R = \rho \frac{L}{A} \qquad A = \pi r^{2} = \pi \left(\frac{d}{2}\right)^{2} \qquad G = \frac{1}{R}
\]

\[
\text{Série: } R_T = \sum R_n \qquad \text{Paralelo: } \frac{1}{R_T} = \sum \frac{1}{R_n}
\]

Prefixos úteis: \(m = 10^{-3}\), \(k = 10^{3}\), \(M = 10^{6}\). Sempre converter mm para metro antes de calcular a área (\(1\,mm = 10^{-3}\,m\)).

---

## Referências

PERUZZO, Lucile Cecília. *Eletricidade*. Indaial: UNIASSELVI, 2016.

SADIKU, Matthew N. O.; MUSA, Sarhan M.; ALEXANDER, Charles K. *Fundamentos de circuitos elétricos*. Porto Alegre: AMGH, 2014.

GUSSOW, Milton. *Eletricidade básica*. Coleção Schaum. Porto Alegre: Bookman, 2009.

LEÃO, Ruth. materiais citados no livro da disciplina sobre classificação de tensões em linhas de transmissão.

ABRADEE. Informações sobre redes de distribuição de média e baixa tensão. Apud PERUZZO, 2016.

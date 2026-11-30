# Regras de negócio — Truco Paulista

**Versão 3.0 | Mesa 12**

## 1. Escopo e vocabulário

A aplicação simula uma partida local de Truco Paulista entre um jogador humano e três bots. Não há dinheiro, cadastro, rede ou torneio. As apostas são exclusivamente pontos da partida.

- **Partida:** disputa até uma dupla alcançar pelo menos 12 pontos.
- **Mão:** distribuição de três cartas por jogador, disputada em até três vazas.
- **Vaza (rodada):** sequência de uma carta por participante.
- **Vira:** carta revelada que determina o valor das manilhas.
- **Mão cangada:** mão cuja primeira vaza terminou empatada.

## 2. Composição e hierarquia

| ID | Regra e critérios de aplicação |
|---|---|
| RN01 | Participam quatro jogadores em posições alternadas: humano (0), adversário (1), parceiro (2), adversário (3). As duplas são 0/2 e 1/3. |
| RN02 | O baralho possui 40 cartas distintas: quatro naipes e dez valores, excluindo 8, 9, 10 e curingas. Em cada mão são embaralhadas e distribuídas três cartas a cada jogador; uma das restantes é revelada como vira. |
| RN03 | A força crescente das cartas comuns é 4, 5, 6, 7, Q, J, K, A, 2, 3. A manilha tem o valor imediatamente posterior ao da vira; depois de 3 vem 4. |
| RN04 | Qualquer manilha supera qualquer carta comum. Entre manilhas, a ordem decrescente é paus (zap), copas (copeta), espadas (espadilha), ouros (pica-fumo). Cartas comuns de mesmo valor possuem força igual, independentemente do naipe. |

Exemplo: vira 7 de ouros → todas as damas são manilhas; Q de paus vence Q de copas, que vence Q de espadas, que vence Q de ouros.

## 3. Turnos e resolução

| ID | Regra e critérios de aplicação |
|---|---|
| RN05 | Cada participante joga uma única carta por vaza, no sentido circular das posições. O jogador que colocou primeiro a carta vencedora abre a próxima vaza; em empate mantém-se o líder anterior (convenção desta aplicação). O iniciador da mão alterna a cada nova distribuição. |
| RN06 | Após quatro jogadas, vence a dupla que possui a maior força na mesa. Se ambas as duplas têm cartas de força máxima igual, a vaza empata. Empate entre cartas da mesma dupla não constitui empate entre duplas. |
| RN07 | A mão termina assim que o resultado for determinado pelos critérios da tabela abaixo. A pontuação é concedida uma única vez por mão. |
| RN08 | Se a primeira vaza empatar, todos devem jogar a maior carta restante, aberta, nas vazas seguintes. Se houver duas cartas comuns igualmente fortes, qualquer uma é válida. A mão de ferro é exceção, pois as cartas não podem ser escolhidas por força. |
| RN09 | Uma carta coberta não possui força e não pode vencer uma carta aberta. Nesta variante, o humano pode cobrir uma carta a partir da segunda vaza, desde que não seja o primeiro a jogar e a mão não esteja cangada nem seja de ferro. |

### Critérios de encerramento (RN07)

A e B representam as duplas; E representa empate. A tabela é simétrica quanto às duplas.

| 1ª vaza | 2ª vaza | 3ª vaza | Resultado |
|---|---|---|---|
| A | A | — | A |
| A | E | — | A |
| E | A | — | A |
| A | B | A | A |
| A | B | B | B |
| A | B | E | A |
| E | E | A ou B | Vencedora da terceira |
| E | E | E | Sem pontos |

## 4. Aumentos de valor

| ID | Regra e critérios de aplicação |
|---|---|
| RN10 | Uma mão normal começa valendo 1 ponto. Os únicos níveis seguintes são 3, 6, 9 e 12, sem saltos. Um pedido suspende os turnos até ser respondido. |
| RN11 | O pedido inicial pode ser feito por qualquer jogador no próprio turno, antes de jogar. Depois de um pedido aceito, somente a dupla que o aceitou pode solicitar o nível seguinte, inclusive em uma vaza posterior. O direito permanece até outro aumento ser aceito ou a mão terminar. |
| RN12 | A dupla desafiada pode aceitar, correr ou contra-aumentar. Aceitar atualiza o valor e retoma o turno interrompido. Correr encerra a mão e concede à solicitante o valor previamente aceito. Contra-aumentar aceita implicitamente o valor pendente e abre um novo pedido. Não existe contra-aumento de 12. |

| Pedido | Valor anterior | Aceitação | Recusa |
|---|---:|---:|---:|
| Truco | 1 | 3 | 1 |
| Seis | 3 | 6 | 3 |
| Nove | 6 | 9 | 6 |
| Doze | 9 | 12 | 9 |

Exemplo: adversários pedem Truco, humano aceita. Na segunda vaza, o humano ou seu parceiro pode pedir Seis em seu turno. Se os adversários correrem, a dupla humana recebe 3 pontos. Se aceitarem, passa a valer 6 e os adversários passam a ter o direito de pedir Nove.

## 5. Mãos especiais e fim da partida

| ID | Regra e critérios de aplicação |
|---|---|
| RN13 | Com exatamente uma dupla em 11, ela pode consultar as cartas do parceiro antes da decisão. Se aceitar, disputa por 3 pontos; se correr, a outra dupla recebe 1. Nenhuma dupla pode aumentar nessa mão. |
| RN14 | Com 11 a 11, disputa-se mão de ferro por 1 ponto, sem aumentos e sem cobertura voluntária. As cartas próprias ficam ocultas até serem jogadas; os bots escolhem aleatoriamente. |
| RN15 | Ao alcançar ou ultrapassar 12 pontos, a dupla vence a partida. Não se inicia outra mão sem reiniciar a partida. Uma mão sem vencedor não altera o placar. |
| RN16 | Cada nova mão reinicia cartas, vazas, valor, direito de aumento e pedido pendente, preservando placar e histórico. Reiniciar a partida zera também placar, histórico e iniciador. |

## 6. Convenções de comunicação e identificação

Os sinais simulam a comunicação discreta entre parceiros, mas qualquer participante pode percebê-los. As regras RN17–RN20 são convenções específicas da aplicação, não um regulamento universal do truco.

| ID | Regra e critérios de aplicação |
|---|---|
| RN17 | Cada participante pode emitir um sinal verdadeiro por vaza, durante a fase de jogadas, mesmo fora do próprio turno. Só pode sinalizar uma carta ainda em sua mão. Não há sinais durante decisões de aposta, decisão de mão de onze, intervalo entre vazas, encerramento ou mão de ferro. |
| RN18 | Existem sete sinais, conforme a tabela abaixo. Os três valores comuns excluem manilhas; os quatro naipes representam exclusivamente a manilha atual daquele naipe. O gesto aparece próximo ao emissor, visível a todos, sem revelar a carta completa ou registrar o sinal no histórico. |
| RN19 | Os bots podem sinalizar automaticamente no próprio turno, usando apenas as cartas que possuem. O último sinal observado do parceiro pode influenciar sua decisão de aumentar. A indicação é descartada quando o parceiro joga uma carta aberta correspondente ou joga coberto; todos os sinais e indicações são limpos na nova mão. Sinalizar não altera turno, pontuação, força das cartas ou direito de aumentar. |
| RN20 | Antes de iniciar cada partida, o humano pode definir os quatro nomes. Os nomes são distintos, desconsiderando maiúsculas/minúsculas, têm até 24 unidades de texto (UTF-16), e campos vazios assumem os nomes padrão após remover espaços nas extremidades. Os nomes não alteram posições, duplas ou controle humano/bot, permanecem durante a partida e podem ser editados na próxima. |

### Convenção dos gestos (RN18)

| Gesto | Informação transmitida |
|---|---|
| 👄 Morder o lábio | Possui 3 comum |
| 👅 Mostrar a língua | Possui A comum |
| 😗 Fazer bico | Possui 2 comum |
| 😙 Assobiar | Possui a manilha de ouros (pica-fumo) |
| 😏 Sorrir de lado | Possui a manilha de espadas (espadilha) |
| 😉 Piscar | Possui a manilha de copas (copeta) |
| 😳 Erguer as sobrancelhas | Possui a manilha de paus (zap) |

Exemplo: se a vira for A, as manilhas são os 2. Um jogador com 2 de paus pode sinalizar Zap, não o 2 comum. Se possuir apenas 2 de paus já jogado, não pode emitir esse sinal. A restrição de um sinal por vaza evita spam e não impede que a mesma carta ainda em mão seja indicada na vaza seguinte.

## 7. Convenções e fontes

Não existe um único regulamento universal para todas as mesas. O projeto adota a maior carta obrigatória na mão cangada por solicitação do trabalho; a restrição de cobertura ao não iniciador e a manutenção do líder em empate preservam a variante anterior. Não se aplicam penalidades de campeonato por carta exposta ou comunicação. A decisão de aposta é representada por dupla (humano responde pela sua); bots usam decisões simplificadas. Essas escolhas delimitam o escopo, não são afirmações de universalidade.

- Jogatina, Truco Paulista: https://ajuda.jogatina.com/hc/pt-br/articles/360001578651-Truco-Paulista
- Truquinho, Regras do truco: https://truquinho.com/regras-do-truco
- Truco Online MTJ, Regras: https://trucomtj.com.br/regras (variante cangada).
- Joga Truco, Regras do Truco Paulista: https://jogatruco.com/pages/regras-do-truco-paulista (aumentos durante a mão).

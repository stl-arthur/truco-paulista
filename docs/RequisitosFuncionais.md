# Requisitos funcionais — Mesa 12

**Versão 3.0** — Todos os requisitos abaixo descrevem comportamentos implementados. A rastreabilidade aponta para regras de negócio (RN) e casos de uso (UC). Prioridade essencial (E) ou desejável (D).

| ID / prioridade | Requisito | Critério de aceitação | RN | UC |
|---|---|---|---|---|
| RF01 / E | Iniciar partida | Após confirmar os nomes, placar 0 × 0 e quatro jogadores com três cartas. | RN01–02, RN16, RN20 | UC01, UC13 |
| RF02 / E | Distribuir e determinar manilhas | Exibir a vira e as quatro manilhas em ordem de força a cada mão. | RN02–04 | UC01, UC09 |
| RF03 / E | Jogar carta aberta | Apenas no turno humano; remover uma carta e registrá-la na mesa. | RN05–06 | UC02 |
| RF04 / E | Jogar carta coberta | Permitir alternar cobertura quando elegível; ocultar valor e naipe da carta jogada. | RN09 | UC03 |
| RF05 / E | Tratar mão cangada | Após empate inicial, habilitar somente cartas de maior força e aplicar a restrição também aos bots. | RN08 | UC02, UC04 |
| RF06 / E | Processar bots e turnos | Alternar jogadas automaticamente, sem exigir ação humana no turno de bot. | RN01, RN05–06 | UC02, UC04 |
| RF07 / E | Solicitar aumento | Mostrar permanentemente o botão com próximo nível; habilitar apenas quando houver direito e turno. | RN10–11 | UC05 |
| RF08 / E | Responder a aumento | Oferecer aceitar, correr e, quando permitido, aumentar; suspender jogadas até resolução. | RN10–12 | UC06 |
| RF09 / E | Resolver vaza e mão | Exibir resultado das quatro cartas e aplicar a tabela de encerramento. | RN06–08, RN15 | UC04 |
| RF10 / E | Atualizar placar | Pontuar uma vez no encerramento; sinalizar vitória a partir de 12. | RN07, RN12–15 | UC04, UC06, UC07 |
| RF11 / E | Decidir mão de onze | Mostrar cartas do parceiro apenas quando a dupla humana precisa decidir; aceitar por 3 ou correr por 1. | RN13 | UC07 |
| RF12 / E | Disputar mão de ferro | Ocultar cartas próprias, impedir aumentos e selecionar cartas sem conhecer sua força. | RN14 | UC08 |
| RF13 / E | Iniciar próxima mão | Disponibilizar botão após mão encerrada sem vitória da partida; preservar placar e alternar iniciador. | RN05, RN15–16 | UC09 |
| RF14 / E | Reiniciar partida | Confirmar encerramento durante a partida; cancelar temporizadores anteriores, abrir configuração e zerar estado ao iniciar. | RN16, RN20 | UC10, UC13 |
| RF15 / D | Consultar estado e histórico | Mostrar jogador ativo, vazas, placar, valor, direito de aumento, vira, manilhas e eventos. | RN03–16 | UC11 |
| RF16 / D | Ajustar ritmo | Oferecer Normal, Tranquilo e Rápido; aplicar aos próximos temporizadores automáticos. | — | UC12 |
| RF17 / E | Configurar nomes | Exibir formulário antes da primeira distribuição e em nova partida; preencher quatro nomes padrão ou personalizados, rejeitar duplicados e nomes acima do limite, manter nomes nas mãos seguintes. | RN20 | UC13 |
| RF18 / E | Emitir sinal | Exibir sete controles com gestos e legenda; habilitar somente sinais válidos da mão do humano, uma vez por vaza, e bloquear fases proibidas. | RN17–18 | UC14 |
| RF19 / E | Observar sinais | Exibir reação temporária junto ao emissor, incluindo bots aliados e adversários; retirar automaticamente ou ao suspender/encerrar a fase de jogo, sem acrescentar ao histórico. | RN18–19 | UC15 |
| RF20 / E | Processar sinais dos bots | Em turno elegível, bot pode emitir sinal válido antes da ação; considerar a indicação do parceiro na heurística de aumento, sem consultar suas cartas privadas. | RN17–19 | UC14, UC15 |

## Delimitação

RF04 refere-se à cobertura pelo jogador humano; não se exige que bots usem essa estratégia. RF08 permite contra-aumento imediato ou aumento posterior por RF07, sem saltar níveis. RF11 é uma decisão de dupla representada pelo humano quando sua dupla está em onze. Não há persistência, autenticação ou multiplayer.

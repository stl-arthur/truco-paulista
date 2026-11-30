# Casos de uso — Mesa 12

**Versão 3.0**

## 1. Fronteira e atores

O sistema é a aplicação local de Truco Paulista. O ator externo é o **Jogador humano**, que interage com as cartas, apostas e controles. Os três bots, o motor de regras e os temporizadores são componentes internos; não são atores UML externos. As ações automáticas aparecem nos fluxos dos casos de uso e em UC04, comportamento interno reutilizado.

## 2. Catálogo detalhado

### UC01 — Iniciar partida
- **Ator:** Jogador. **Gatilho:** confirmação do formulário de configuração.
- **Pré-condição:** aplicação carregada. **Pós-condição:** mão inicial pronta, placar zerado.
- **Fluxo principal:** 1. Sistema executa UC13 antes de inicializar placar e histórico. 2. Embaralha 40 cartas e distribui três a cada participante. 3. Revela a vira e calcula manilhas. 4. Exibe mesa, cartas e primeiro turno.
- **Alternativa:** se reiniciar uma partida existente, UC10 trata confirmação e cancelamento dos temporizadores.
- **Referências:** RF01–02, RF17; RN01–04, RN16, RN20.

### UC02 — Jogar carta
- **Ator:** Jogador. **Gatilho:** seleção de carta da mão.
- **Pré-condição:** turno humano, fase de jogo, carta elegível. **Pós-condição:** carta removida da mão e exibida na mesa.
- **Fluxo principal:** 1. Jogador seleciona carta. 2. Sistema valida turno e elegibilidade. 3. Registra carta e evento. 4. Avança para o próximo participante. 5. Bots jogam automaticamente nos respectivos turnos.
- **Alternativas:** A1. Em mão cangada, cartas inferiores ficam desabilitadas; se houver empate de força, qualquer máxima é válida. A2. Em mão de ferro, escolha ocorre às cegas (UC08). A3. Carta coberta segue UC03. A4. Na quarta jogada, executar UC04. A5. Fora do turno ou durante aposta, nenhuma carta é aceita.
- **Referências:** RF03–06, RF09; RN05–09, RN14.

### UC03 — Jogar carta coberta
- **Ator:** Jogador. **Gatilho:** selecionar opção de cobertura antes da carta.
- **Pré-condição:** turno próprio, segunda ou terceira vaza, outro jogador já jogou, mão não cangada nem de ferro. **Pós-condição:** carta coberta sem força na mesa.
- **Fluxo principal:** 1. Ativa cobertura. 2. Sistema informa o modo. 3. Seleciona carta conforme UC02. 4. Sistema exibe o verso e registra jogada sem revelar a carta. 5. Desativa cobertura.
- **Alternativa:** jogador pode desativar a opção antes de jogar; se não elegível, opção indisponível.
- **Referências:** RF04; RN09.

### UC04 — Resolver vaza e mão (interno)
- **Responsável:** motor. **Gatilho:** quarta carta de uma vaza.
- **Pré-condição:** quatro cartas jogadas. **Pós-condição:** próxima vaza preparada ou mão encerrada e pontuada.
- **Fluxo principal:** 1. Compara forças. 2. Registra vencedora ou empate. 3. Mantém as cartas na mesa durante o intervalo configurado. 4. Consulta critérios RN07. 5. Se não houver vencedor definitivo, prepara nova vaza. 6. Caso contrário, atualiza placar e verifica vitória da partida.
- **Alternativas:** A1. Empate inicial ativa RN08. A2. Três empates encerram sem pontos. A3. Se placar atingir 12, oferece nova partida; senão, UC09 fica disponível.
- **Referências:** RF05–06, RF09–10; RN05–08, RN15.

### UC05 — Solicitar aumento
- **Ator:** Jogador. **Gatilho:** clicar em Truco/Seis/Nove/Doze.
- **Pré-condição:** mão normal, turno próprio, direito de aumento, valor inferior a 12. **Pós-condição:** pedido pendente, turnos suspensos.
- **Fluxo principal:** 1. Sistema informa próximo nível. 2. Jogador solicita. 3. Valida elegibilidade. 4. Registra pedido e suspende jogadas. 5. Adversário responde automaticamente após intervalo (mesmas regras de UC06).
- **Alternativas:** A1. Após aceitar Truco dos adversários, jogador pode pedir Seis em turno de vaza posterior. A2. Se não houver direito, botão permanece visível, desabilitado, com explicação. A3. Bots também podem iniciar pedido no próprio turno; humano responde em UC06.
- **Referências:** RF07–08; RN10–12.

### UC06 — Responder a aumento
- **Ator:** Jogador (representando a dupla). **Gatilho:** pedido dos adversários.
- **Pré-condição:** aposta pendente para a dupla humana. **Pós-condição:** mão retomada, encerrada ou com novo pedido pendente.
- **Fluxo principal:** 1. Sistema apresenta valor atual e solicitado. 2. Jogador aceita. 3. Sistema atualiza valor e transfere direito do próximo aumento à dupla que aceitou. 4. Retoma o turno interrompido.
- **Alternativas:** A1. Correr: concede valor anterior à solicitante e encerra a mão. A2. Contra-aumentar: aceita implicitamente e abre novo pedido um nível acima, aguardando resposta. A3. Se pedido é Doze, não existe contra-aumento. A4. Enquanto pendente, cartas e pedidos comuns permanecem bloqueados.
- **Referências:** RF08, RF10; RN10–12, RN15.

### UC07 — Decidir mão de onze
- **Ator:** Jogador. **Gatilho:** nova mão com apenas sua dupla em 11.
- **Pré-condição:** fase de decisão especial. **Pós-condição:** mão vale 3 ou adversários recebem 1.
- **Fluxo principal:** 1. Sistema mostra cartas próprias e do parceiro. 2. Jogador aceita jogar. 3. Sistema define valor 3, oculta novamente as cartas do parceiro e inicia os turnos sem aumentos.
- **Alternativas:** A1. Correr concede 1 aos adversários e encerra a mão. A2. Se adversários estão em 11, decisão automática; não se revelam suas cartas ao humano.
- **Referências:** RF10–11; RN13, RN15.

### UC08 — Jogar na mão de ferro
- **Ator:** Jogador. **Gatilho:** nova mão com placar 11 × 11.
- **Pré-condição:** mão de ferro. **Pós-condição:** carta escolhida sem conhecer valor ou naipe.
- **Fluxo principal:** 1. Sistema oculta as cartas próprias e bloqueia aumentos. 2. Jogador escolhe uma posição no seu turno. 3. Revela somente a carta jogada. 4. Bots escolhem aleatoriamente. 5. Seguem as regras de resolução.
- **Alternativas:** empate inicial não obriga selecionar por força; empate total não pontua.
- **Referências:** RF12; RN14–15.

### UC09 — Iniciar próxima mão
- **Ator:** Jogador. **Gatilho:** botão Próxima mão.
- **Pré-condição:** mão encerrada e nenhuma dupla vencedora da partida. **Pós-condição:** nova distribuição com placar preservado.
- **Fluxo principal:** 1. Jogador solicita próxima mão. 2. Sistema alterna iniciador e limpa estado da mão anterior. 3. Distribui e calcula nova vira. 4. Detecta mão normal, de onze ou de ferro. 5. Inicia fase apropriada.
- **Alternativa:** se partida terminou, botão não é apresentado; nova partida usa UC10.
- **Referências:** RF02, RF13; RN02–05, RN13–16.

### UC10 — Reiniciar partida
- **Ator:** Jogador. **Gatilho:** Nova partida ou Jogar novamente.
- **Pré-condição:** aplicação carregada. **Pós-condição:** estado novo, sem callbacks da partida anterior.
- **Fluxo principal:** 1. Jogador solicita reinício. 2. Sistema pede confirmação pelo botão Nova partida. 3. Ao confirmar, cancela temporizadores e abre UC01 com configuração UC13 antes de distribuir.
- **Alternativas:** A1. Cancelar mantém estado. A2. Após vitória, Jogar novamente abre a configuração diretamente, sem confirmação.
- **Referências:** RF14, RF17; RN16, RN20.

### UC11 — Consultar informações da partida
- **Ator:** Jogador. **Gatilho:** observar placar, mesa ou histórico.
- **Pré-condição:** partida iniciada. **Pós-condição:** nenhum estado de jogo alterado.
- **Fluxo principal:** 1. Sistema disponibiliza placar, valor aceito, resultados das vazas e turno. 2. Mostra vira e hierarquia de manilhas. 3. Registra eventos no histórico em ordem mais recente primeiro. 4. Jogador consulta as informações.
- **Alternativa:** informações privadas dos bots não são mostradas, salvo a consulta do parceiro prevista em UC07.
- **Referências:** RF15; RN03–16.

### UC12 — Ajustar ritmo
- **Ator:** Jogador. **Gatilho:** selecionar ritmo.
- **Pré-condição:** interface carregada. **Pós-condição:** próximos atrasos usam o fator selecionado.
- **Fluxo principal:** 1. Jogador seleciona Normal, Tranquilo ou Rápido. 2. Sistema aplica fator aos próximos agendamentos de bots, respostas e resultados.
- **Alternativa:** temporizador já agendado mantém duração original; não se reinicia turno nem se perde jogada.
- **Referências:** RF16; RNF01.

### UC13 — Configurar nomes dos participantes
- **Ator:** Jogador. **Gatilho:** abertura da aplicação ou nova partida confirmada.
- **Pré-condição:** formulário de configuração aberto; não há jogadas em andamento. **Pós-condição:** quatro nomes válidos associados às posições fixas.
- **Fluxo principal:** 1. Sistema apresenta campos agrupados por dupla, com nomes padrão (ou da partida anterior). 2. Jogador edita os campos desejados. 3. Confirma Começar partida. 4. Sistema remove espaços nas extremidades, aplica padrões a campos vazios e valida tamanho e unicidade. 5. Guarda nomes em memória e retorna a UC01, que inicia a partida.
- **Alternativas:** A1. Nomes duplicados ou longos: apresentar mensagem e manter formulário aberto. A2. Manter os padrões: confirmar sem editar. A3. Se a partida anterior já foi encerrada por confirmação, o formulário permanece aberto até um início válido; não há retorno à partida descartada.
- **Referências:** RF01, RF14, RF17; RN01, RN16, RN20; RNF08, RNF11.

### UC14 — Emitir sinal
- **Ator:** Jogador. **Gatilho:** selecionar um dos sete gestos.
- **Pré-condição:** fase de jogadas, mão não de ferro, emissor ainda não sinalizou na vaza e possui carta correspondente. **Pós-condição:** reação temporária associada ao emissor; novo sinal do mesmo emissor bloqueado até a próxima vaza.
- **Fluxo principal:** 1. Sistema calcula os sinais elegíveis a partir das cartas restantes e da manilha. 2. Jogador escolhe um gesto habilitado. 3. Sistema valida a seleção, registra o uso na vaza e mostra a reação junto ao nome do jogador. 4. Sistema remove a reação após o intervalo previsto, preservando o fluxo de turnos.
- **Alternativas:** A1. Carta inexistente, já jogada ou sinal repetido: ação indisponível. A2. Mão de ferro ou fase proibida: todos os controles desabilitados. A3. Em turno de bot, ele pode escolher o sinal válido mais forte e emitir automaticamente antes da jogada; o humano não controla essa escolha. A4. Mudança de fase ou reinício retira a reação antecipadamente.
- **Referências:** RF18–20; RN17–19; RNF10–11.

### UC15 — Observar sinais da mesa
- **Ator:** Jogador. **Gatilho:** reação de outro participante durante a partida.
- **Pré-condição:** um sinal foi emitido em fase válida. **Pós-condição:** jogador pode interpretar o gesto durante sua exibição; nenhum estado de jogo é alterado pela observação humana.
- **Fluxo principal:** 1. Sistema apresenta o gesto junto à posição do emissor, aliado ou adversário. 2. Jogador identifica o emissor e associa o gesto à legenda disponível. 3. Sistema retira a reação automaticamente. 4. O jogador pode usar a informação na sua estratégia de cartas e apostas.
- **Alternativas:** A1. Caso não perceba o gesto a tempo, não existe reprodução pelo histórico. A2. Bots consideram o último sinal do parceiro como indício para aumentar; não consultam cartas privadas para confirmar esse indício. A3. Ao jogar carta correspondente ou coberta, a indicação anterior é invalidada conservadoramente.
- **Referências:** RF19–20; RN18–19; RNF10–11.

## 3. Relacionamentos UML

- UC03 e UC08 **estendem** UC02 em condições específicas; a seta aponta para o caso base.
- UC04 **estende** UC02 quando a quarta carta é jogada; é um processamento interno, sem associação direta ao ator.
- UC10 **inclui** UC01, pois um reinício confirmado sempre inicializa uma nova partida. Cancelar a confirmação é fluxo alternativo anterior à inclusão.
- UC05 e UC06 são independentes no diagrama: o humano pode solicitar ou receber pedidos em momentos diferentes. A relação entre eles ocorre pelo estado de aposta, não por inclusão obrigatória.
- UC07 e UC09 são associados diretamente ao jogador; sua disponibilidade depende do estado da partida. O diagrama não representa sequência temporal.

- UC01 **inclui** UC13: toda nova partida requer confirmação dos nomes, mesmo quando os valores padrão são mantidos. A edição dos nomes não muda a formação das duplas.
- UC14 e UC15 têm associações diretas ao jogador e não são inclusões obrigatórias de UC02: a comunicação é opcional e pode ocorrer fora do turno humano. UC15 representa a percepção dos sinais, sem exigir clique. Os bots continuam internos ao sistema.

Veja `DiagramaCasosDeUso.svg` e sua fonte `DiagramaCasosDeUso.puml`.

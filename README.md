# Mesa 12 — Truco Paulista | versão 3.0

Jogo local de quatro participantes (humano e três bots), em duas duplas, com documentação de análise de sistemas.

## Executar

Extraia o ZIP e abra `jogo/index.html` em um navegador moderno. Não é necessário instalar dependências ou iniciar servidor. Defina os quatro nomes e confirme **Começar partida**. O placar começa em 0 × 0. Selecione uma carta quando for sua vez. O botão central amarelo mostra o próximo aumento e informa quem tem direito a solicitá-lo. Na primeira vaza empatada, jogue a maior carta restante (variante adotada). Escolha o ritmo no cabeçalho.

## Organização

- `jogo/index.html`: estrutura semântica da interface.
- `jogo/style.css`: componentes visuais e responsividade.
- `jogo/engine.js`: regras puras de cartas, vazas, apostas e elegibilidade.
- `jogo/app.js`: estado, bots, temporizadores e atualização da interface.
- `docs/`: regras de negócio (20), requisitos funcionais (20), não funcionais (11), casos de uso (15), diagrama SVG e fonte PlantUML.
- `tests/engine.test.js`: testes automatizados do motor; executar `node tests/engine.test.js`.

## Escopo e decisões

Apostas representam pontos, sem dinheiro. A dupla que aceita o último aumento pode solicitar o próximo mais tarde. A mão cangada exige maior carta aberta em cada vaza posterior, exceto mão de ferro. A variante mantém o líder anterior em empate e restringe cobertura a não iniciadores. Bots usam heurísticas simples, sem consultar cartas privadas de parceiros em mãos normais. Não há multiplayer, persistência nem penalidades de torneio. Consulte `docs/RegrasDeNegocio.md` para fontes e detalhes.

## Sinais e participantes

Os sete botões de sinais ficam abaixo das ações. Em cada vaza, escolha um gesto de uma carta que ainda possui, inclusive fora do seu turno. Os gestos aparecem brevemente junto ao nome do emissor; os bots também sinalizam e os adversários podem ser observados. Os quatro naipes correspondem às manilhas, não a cartas comuns de qualquer valor. Não há sinais na mão de ferro ou durante decisões de aposta. No ritmo Normal, a reação dura até 1,4 s; um bot que sinaliza aguarda mais 1,5 s antes de agir. Os sinais não entram no histórico. A legenda é uma convenção da aplicação, não um padrão universal de gestos.

Os nomes podem ser alterados antes de cada partida. Os campos vazios usam os padrões Você, Lucas, Rafael e Marina (na ordem das posições 0 a 3); os nomes não mudam as duplas. Nada é enviado à rede ou persistido após recarregar a página.

## Validação da versão 3

Execute `node tests/engine.test.js` a partir da raiz. O teste opcional `python tests/interface_test.py` requer Playwright e Chromium em `/usr/bin/chromium`; incorpora os arquivos na página de teste porque o ambiente bloqueia `file://`. Verifica configuração, duplicidade, sinais, expiração, reação do bot, reinício e largura móvel. Não exige essas ferramentas para jogar.

# Requisitos não funcionais — Mesa 12

**Versão 3.0** — A tabela distingue condições verificáveis de metas de qualidade. Não são prometidas certificações ou compatibilidade não testada.

| ID | Categoria | Requisito | Verificação |
|---|---|---|---|
| RNF01 | Usabilidade / ritmo | No ritmo normal, jogadas de bots aguardam 1,8 s (mais 1,5 s caso emitam um sinal antes da ação), respostas automáticas 2,3 s e resultados de vaza permanecem 3,5 s. Tranquilo multiplica por 1,6; Rápido por 0,65. | Conferir constantes e observar temporizadores; navegador pode atrasar callbacks. |
| RNF02 | Legibilidade visual | Cartas têm valor nos cantos, símbolo central, naipes vermelhos/escuros e borda de manilha. O botão de aumento permanece em posição destacada. | Inspeção visual e do DOM. |
| RNF03 | Acessibilidade básica | Controles nativos por teclado, foco visível, rótulos de cartas e estado textual além de cores. Cartas ocultas não anunciam seu valor. | Navegar com Tab e conferir atributos; não implica conformidade WCAG integral. |
| RNF04 | Responsividade | A interface reorganiza colunas em telas menores, mantendo cartas e controles acessíveis. | Testar largura de 390 e 1366 px. |
| RNF05 | Manutenibilidade | HTML, CSS, motor e controlador ficam em arquivos separados, com indentação e nomes descritivos; funções puras de regras podem ser testadas isoladamente. | Revisão de código e testes Node. |
| RNF06 | Confiabilidade | Bloquear ações fora da fase/turno, impedir aumento acima de 12, invalidar temporizadores ao reiniciar e evitar pontuação duplicada. | Testes do motor e integração. |
| RNF07 | Portabilidade | Executar localmente em navegador moderno, sem dependências externas, servidor ou instalação para jogar. | Abrir index.html via file://; testes em Chromium. |
| RNF08 | Privacidade | Não transmitir dados, usar contas ou armazenar informações pessoais. Estado e nomes mantidos em memória da página, sem persistência. | Inspecionar código e ausência de chamadas de rede. |
| RNF09 | Consistência documental | Regras, requisitos e casos de uso têm IDs estáveis nesta versão e referências cruzadas. | Conferir matriz de rastreabilidade. |
| RNF10 | Temporalidade / sinais | Reações têm duração nominal de 1,4 s no ritmo Normal, 2,24 s no Tranquilo e 0,91 s no Rápido; são removidas antes disso quando a fase de jogo termina. Temporizadores de sinais são independentes dos turnos e cancelados ao reiniciar. | Observar expiração e testar reinício/alternância de fase; conferir ausência de histórico dos sinais. |
| RNF11 | Legibilidade e entrada de dados | Formulário apresenta rótulos, limite de entrada e mensagem de erro; nomes são inseridos como texto, não HTML. Gestos têm legenda, rótulo acessível e não dependem apenas de cor; a reação não desloca a mesa. | Testar teclado, nomes com caracteres especiais e layout estreito. |

## Observações

O ritmo é um atraso intencional, não uma meta de desempenho computacional. A mudança de ritmo afeta o próximo agendamento, não o temporizador que já está em execução. O suporte a leitores de tela e a outros navegadores deve ser validado separadamente antes de afirmar compatibilidade ampla.

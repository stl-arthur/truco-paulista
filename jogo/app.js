'use strict';

// Controller: manages the match, timers and interactions with the DOM.
const E = Truco;
const $ = id => document.getElementById(id);
const defaultNames = ['Você', 'Lucas', 'Rafael', 'Marina'];
let names = [...defaultNames];
const teams = ['Sua dupla', 'Adversários'];
const bets = { 3: 'Truco', 6: 'Seis', 9: 'Nove', 12: 'Doze' };
const suitNames = { '♣': 'Paus', '♥': 'Copas', '♠': 'Espadas', '♦': 'Ouros' };
const trumpNames = { '♣': 'Zap', '♥': 'Copeta', '♠': 'Espadilha', '♦': 'Pica-fumo' };
const delays = { bot: 1800, bet: 2300, round: 3500 };
let s, timer, epoch = 0;
const reactionTimers = new Map();

function log(text) {
    s.history.unshift(text);
}

function later(fn, ms) {
    clearTimeout(timer);
    const token = epoch;
    timer = setTimeout(() => {
        if (token === epoch) fn();
    }, ms * Number($('pace').value));
}

// Match and hand lifecycle.
function start() {
    clearTimeout(timer);
    clearReactions();
    epoch++;
    s = { score: [0, 0], starter: 0, history: [], phase: '', message: '' };
    newHand();
}

function newHand() {
    clearTimeout(timer);
    clearReactions();
    epoch++;
    const d = E.shuffle(E.deck());
    Object.assign(s, {
        hands: Array.from({ length: 4 }, () => d.splice(0, 3)),
        vira: d.pop(), plays: [], rounds: [], turn: s.starter,
        leader: s.starter, value: 1, raiseRight: null, pending: null,
        covered: false, phase: 'play', elevenTeam: null,
        signaled: [false, false, false, false], reactions: {},
        knownSignals: [null, null, null, null]
    });
    s.m = E.manilha(s.vira);
    s.special = s.score.every(n => n === 11) ? 'iron' : s.score.includes(11) ? 'eleven' : 'normal';
    log(`Nova mão • vira ${s.vira.rank}${s.vira.suit} • manilha ${s.m}`);
    if (s.special === 'eleven') {
        s.elevenTeam = s.score.indexOf(11);
        s.phase = 'eleven';
        s.message = `${teams[s.elevenTeam]}: mão de onze. Jogar por 3 ou correr?`;
        render();
        if (s.elevenTeam === 1) later(() => decideEleven(elevenQuality(1) > 6), delays.bet);
        return;
    }
    if (s.special === 'iron') log('Mão de ferro: cartas ocultas e sem aumentos.');
    advance();
}

function quality(player) {
    const values = s.hands[player].map(c => E.strength(c, s.m));
    return values.length ? Math.max(...values) : 0;
}

function elevenQuality(team) {
    return (quality(team) + quality(team + 2)) / 2;
}

function decideEleven(yes) {
    if (s.phase !== 'eleven') return;
    if (!yes) {
        log(`${teams[s.elevenTeam]} correu da mão de onze.`);
        finish(1 - s.elevenTeam, 1);
        return;
    }
    s.value = 3;
    log('Mão de onze aceita: vale 3.');
    advance();
}

// Reactions use independent timers: they never cancel a scheduled turn.
function clearReactions() {
    reactionTimers.forEach(id => clearTimeout(id));
    reactionTimers.clear();
    if (s) s.reactions = {};
}

function sendSignal(player, id) {
    const signal = E.availableSignals(s, player).find(item => item.id === id);
    if (!signal) return false;
    s.signaled[player] = true;
    s.knownSignals[player] = signal;
    s.reactions[player] = signal;
    const token = epoch;
    reactionTimers.set(player, setTimeout(() => {
        if (token !== epoch) return;
        delete s.reactions[player];
        reactionTimers.delete(player);
        $(`p${player}`).querySelector('.reaction')?.remove();
    }, 1400 * Number($('pace').value)));
    renderReaction(player);
    renderSignals();
    return true;
}

function renderReaction(player) {
    const seat = $(`p${player}`);
    seat.querySelector('.reaction')?.remove();
    if (!s.reactions[player]) return;
    const reaction = node('span', 'reaction', s.reactions[player].icon);
    reaction.setAttribute('role', 'img');
    reaction.setAttribute('aria-label', s.reactions[player].gesture);
    seat.append(reaction);
}

function renderSignals() {
    const available = E.availableSignals(s, 0).map(signal => signal.id);
    $('signal-buttons').replaceChildren(...E.signals.map(signal => {
        const b = button('', () => sendSignal(0, signal.id));
        b.className = 'signal-button';
        b.append(node('span', 'gesture', signal.icon), node('span', '', signal.label));
        b.title = `${signal.gesture} — ${signal.label}`;
        b.setAttribute('aria-label', b.title);
        b.disabled = !available.includes(signal.id);
        return b;
    }));
    $('signal-hint').textContent = s.special === 'iron' ? 'Sinais indisponíveis na mão de ferro.' :
        s.phase !== 'play' ? 'Sinais disponíveis durante as jogadas.' :
        s.signaled[0] ? 'Você já sinalizou nesta vaza.' :
        'Escolha um sinal de uma carta que ainda possui. Um por vaza, mesmo fora do seu turno.';
}

// Betting: accepting transfers the right to request the next level.
function raise(player) {
    if (!E.canRaise(s, player)) return;
    s.pending = { team: player % 2, target: E.nextRaise(s.value) };
    log(`${names[player]} pede ${bets[s.pending.target]}!`);
    betPrompt();
}

function betPrompt() {
    clearReactions();
    s.phase = 'bet';
    s.message = `${teams[s.pending.team]} pede ${bets[s.pending.target]}! Mão ainda vale ${s.value}.`;
    render();
    if (s.pending.team === 0) {
        later(() => {
            const player = s.turn % 2 === 0 ? (s.turn + 1) % 4 : s.turn;
            const q = quality(player);
            const action = q < 4 ? 'run' : q >= 10 && s.pending.target < 12 && Math.random() < .4 ? 'raise' : 'accept';
            respond(action);
        }, delays.bet);
    }
}

function respond(action) {
    if (s.phase !== 'bet') return;
    if (action === 'raise' && s.pending.target === 12) return;
    const previous = s.pending;
    const result = E.resolveBet(s.value, previous, action);
    if (action === 'run') {
        log(`${teams[1 - previous.team]} correu do pedido de ${previous.target}.`);
        finish(result.winner, result.points);
        return;
    }
    Object.assign(s, result);
    log(`${teams[1 - previous.team]} aceitou ${s.value} pontos.`);
    if (s.pending) {
        log(`${teams[s.pending.team]} aumentou para ${s.pending.target}.`);
        betPrompt();
    } else {
        advance();
    }
}

// Turns and round resolution.
function canged() {
    return s.special !== 'iron' && s.rounds[0] === null;
}

function canCover() {
    return s.phase === 'play' && s.turn === 0 && s.rounds.length > 0 &&
        s.plays.length > 0 && s.special !== 'iron' && !canged();
}

function advance() {
    s.phase = 'play';
    s.message = `Vaza ${s.rounds.length + 1} • ${s.turn === 0 ? 'Sua vez de jogar' : names[s.turn] + ' está pensando…'}`;
    if (canged()) s.message += ' • Maior carta obrigatória';
    render();
    if (s.turn !== 0) later(bot, delays.bot);
}

function bot(afterSignal = false) {
    if (s.phase !== 'play' || s.turn === 0) return;
    const p = s.turn;
    const h = s.hands[p];
    const options = E.availableSignals(s, p);
    if (!afterSignal && options.length && Math.random() < .65) {
        const strongest = options.reduce((a, b) =>
            E.signalStrength(a, s.m) >= E.signalStrength(b, s.m) ? a : b);
        sendSignal(p, strongest.id);
        later(() => bot(true), 1500);
        return;
    }
    const partnerSignal = s.knownSignals[(p + 2) % 4];
    const support = partnerSignal && E.signalStrength(partnerSignal, s.m) >= 10 ? 2 : 0;
    if (E.canRaise(s, p) && quality(p) + support >= 8 && Math.random() < .45) {
        raise(p);
        return;
    }
    let i;
    if (s.special === 'iron') {
        i = Math.floor(Math.random() * h.length);
    } else if (canged()) {
        i = E.legalCards(s, p)[0];
    } else {
        const sorted = h.map((c, i) => ({ i, v: E.strength(c, s.m) })).sort((a, b) => a.v - b.v);
        const max = Math.max(-1, ...s.plays.map(x => E.strength(x.card, s.m)));
        const best = s.plays.filter(x => E.strength(x.card, s.m) === max);
        const partnerWinning = best.length > 0 && best.every(x => x.player % 2 === p % 2);
        i = (partnerWinning ? sorted[0] : sorted.find(x => x.v > max) || sorted[0]).i;
    }
    play(p, i, false);
}

function play(p, i, cover) {
    if (s.phase !== 'play' || p !== s.turn || !E.legalCards(s, p).includes(i)) return;
    const c = s.hands[p].splice(i, 1)[0];
    cover = Boolean(cover && canCover());
    // A covered play may consume the hinted card; never inspect it for inference.
    if (s.knownSignals[p] && (cover || E.signalMatches(c, s.knownSignals[p], s.m))) {
        s.knownSignals[p] = null;
    }
    s.plays.push({ player: p, card: { ...c, covered: cover } });
    s.covered = false;
    log(`${names[p]} jogou ${cover ? 'carta coberta' : c.rank + c.suit}.`);
    if (s.plays.length < 4) {
        s.turn = (p + 1) % 4;
        advance();
        return;
    }
    const result = E.round(s.plays, s.m);
    s.rounds.push(result.team);
    clearReactions();
    s.phase = 'pause';
    s.message = result.team === null ? 'Vaza empatada!' : `${teams[result.team]} venceu a vaza!`;
    if (s.rounds.length === 1 && canged()) s.message += ' Próxima vaza: todos mostram a maior carta.';
    log(s.message);
    render();
    later(() => {
        const w = E.winner(s.rounds);
        if (w !== undefined) {
            finish(w, s.value);
            return;
        }
        s.plays = [];
        s.signaled = [false, false, false, false];
        s.turn = s.leader = result.team === null ? s.leader : result.leader;
        advance();
    }, delays.round);
}

function finish(team, points) {
    clearTimeout(timer);
    clearReactions();
    s.phase = 'end';
    s.pending = null;
    if (team !== null) s.score[team] += points;
    s.message = team === null ? 'Mão empatada, sem pontos.' : `${teams[team]} ganha ${points} ponto(s).`;
    log(s.message);
    if (s.score.some(x => x >= 12)) {
        s.phase = 'gameover';
        s.message = `${teams[s.score[0] >= 12 ? 0 : 1]} venceu a partida!`;
        log(s.message);
    }
    render();
}

// Presentation: card components, scoreboard, table and actions.
function node(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
}

function card(c, hidden = false, interactive = false) {
    const e = node(interactive ? 'button' : 'span', 'card');
    if (hidden) {
        e.classList.add('back');
        e.append(node('span', 'pip', '✦'));
        e.setAttribute('aria-label', 'Carta oculta');
    } else {
        if ('♥♦'.includes(c.suit)) e.classList.add('red');
        if (c.rank === s.m) e.classList.add('trump');
        const corner = () => {
            const x = node('span', 'corner');
            x.append(node('span', '', c.rank), document.createElement('br'), node('span', '', c.suit));
            return x;
        };
        const bottom = corner();
        bottom.classList.add('bottom');
        e.append(corner(), node('span', 'pip', c.suit), bottom);
        e.setAttribute('aria-label', `${c.rank} de ${suitNames[c.suit]}${c.rank === s.m ? ', manilha' : ''}`);
    }
    return e;
}

function button(label, fn) {
    const b = node('button', '', label);
    b.onclick = fn;
    return b;
}

function renderScore() {
    const score = $('score');
    score.replaceChildren();
    teams.forEach((n, i) => {
        const row = node('div', 'scoreline', n);
        row.append(node('b', '', s.score[i]));
        score.append(row);
    });
    score.append(node('p', '', `Mão vale ${s.value} ponto(s)`));
    const rounds = node('div', 'vazas');
    for (let i = 0; i < 3; i++) {
        const result = s.rounds[i];
        rounds.append(node('span', 'vaza', `${i + 1}: ${result === undefined ? '—' : result === null ? 'Empate' : result === 0 ? 'Nós' : 'Eles'}`));
    }
    score.append(rounds);
    $('manilhas').replaceChildren(...[...E.suits].reverse().map((suit, i) => {
        const row = node('div', 'manilha-row');
        row.append(card({ rank: s.m, suit }), node('span', '', `${i + 1}º ${trumpNames[suit]} · ${suitNames[suit]}`));
        return row;
    }));
}

function renderTable() {
    $('status').textContent = s.message;
    $('vira').replaceChildren(card(s.vira), node('span', '', `Vira • manilha ${s.m}`));
    $('played').replaceChildren(...s.plays.map(p => {
        const e = node('div', 'played-item', names[p.player]);
        e.append(card(p.card, p.card.covered));
        return e;
    }));
    for (let p = 0; p < 4; p++) {
        const e = $(`p${p}`);
        e.classList.toggle('active', s.phase === 'play' && s.turn === p);
        e.replaceChildren(node('strong', '', names[p]), node('span', 'count', `${s.hands[p].length} cartas`));
        e.classList.toggle('ally', p % 2 === 0);
        renderReaction(p);
        if (p === 2 && s.phase === 'eleven' && s.elevenTeam === 0) {
            const preview = node('div', 'partner-preview');
            preview.append(...s.hands[p].map(c => card(c)));
            e.append(preview);
        }
    }
    const legal = E.legalCards(s, 0);
    $('hand').replaceChildren(...s.hands[0].map((c, i) => {
        const b = card(c, s.special === 'iron', true);
        b.disabled = s.phase !== 'play' || s.turn !== 0 || !legal.includes(i);
        b.onclick = () => play(0, i, s.covered);
        if (s.special === 'iron') b.setAttribute('aria-label', `Carta oculta ${i + 1}`);
        return b;
    }));
    $('hand-hint').textContent = canged() ? 'Mão cangada: somente a maior carta restante pode ser jogada.' :
        s.special === 'iron' ? 'Mão de ferro: escolha sem ver as cartas.' :
        s.covered ? 'A próxima carta será jogada coberta.' : 'Suas cartas';
}

function renderActions() {
    const a = $('actions');
    a.replaceChildren();
    const target = E.nextRaise(s.value);
    const raiseButton = $('raise');
    raiseButton.textContent = target ? `${bets[target].toUpperCase()}!` : 'APOSTA MÁXIMA';
    raiseButton.disabled = !E.canRaise(s, 0);
    $('raise-hint').textContent = s.special !== 'normal' ? 'Aumentos indisponíveis nesta mão especial.' :
        s.phase === 'bet' ? 'Aguardando resposta ao pedido.' :
        ['end', 'gameover'].includes(s.phase) ? 'Mão encerrada.' :
        !target ? 'Limite de 12 pontos.' : s.raiseRight === 1 ? 'Somente os adversários podem pedir o próximo aumento.' :
        s.turn !== 0 || s.phase !== 'play' ? 'Aguarde sua vez para pedir.' : `Peça ${target} pontos antes de jogar sua carta.`;
    if (canCover()) a.append(button(s.covered ? 'Jogar aberta' : 'Cobrir próxima carta', () => {
        s.covered = !s.covered;
        render();
    }));
    if (s.phase === 'bet' && s.pending.team === 1) {
        a.append(button(`Aceitar (${s.pending.target})`, () => respond('accept')),
            button(`Correr (${s.value} para eles)`, () => respond('run')));
        if (s.pending.target < 12) a.append(button(`Aumentar para ${E.nextRaise(s.pending.target)}`, () => respond('raise')));
    }
    if (s.phase === 'eleven' && s.elevenTeam === 0) {
        a.append(button('Jogar por 3', () => decideEleven(true)), button('Correr (1 ponto)', () => decideEleven(false)));
    }
    if (s.phase === 'end') a.append(button('Próxima mão', () => {
        s.starter = (s.starter + 1) % 4;
        newHand();
    }));
    if (s.phase === 'gameover') a.append(button('Jogar novamente', openSetup));
}

function render() {
    renderScore();
    renderTable();
    renderActions();
    renderSignals();
    $('history').replaceChildren(...s.history.map(t => node('div', '', t)));
}

// The setup is shown before the first deal and before each new match.
function openSetup() {
    clearTimeout(timer);
    clearReactions();
    epoch++;
    if (s) s.phase = 'setup';
    $('match').hidden = true;
    $('restart').disabled = true;
    names.forEach((name, i) => { $(`name${i}`).value = name; });
    $('setup-error').textContent = '';
    $('setup').showModal();
}

$('setup').addEventListener('cancel', event => event.preventDefault());
$('setup-form').addEventListener('submit', event => {
    event.preventDefault();
    const proposed = defaultNames.map((fallback, i) =>
        $(`name${i}`).value.trim() || fallback);
    if (proposed.some(name => name.length > 24) ||
        new Set(proposed.map(name => name.toLocaleLowerCase('pt-BR'))).size !== 4) {
        $('setup-error').textContent = 'Use quatro nomes diferentes, de até 24 caracteres.';
        return;
    }
    names = proposed;
    $('setup').close();
    $('match').hidden = false;
    $('restart').disabled = false;
    start();
});

$('raise').onclick = () => raise(0);
$('restart').onclick = () => {
    if (confirm('Encerrar a partida atual e configurar uma nova?')) openSetup();
};
openSetup();

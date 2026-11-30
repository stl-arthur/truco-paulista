(function (root) {
    'use strict';
    const ranks = ['4', '5', '6', '7', 'Q', 'J', 'K', 'A', '2', '3'];
    const suits = ['♦', '♠', '♥', '♣'];
    const ladder = [1, 3, 6, 9, 12];

    function deck() {
        return ranks.flatMap(rank => suits.map(suit => ({ rank, suit })));
    }

    function shuffle(cards, rng = Math.random) {
        for (let i = cards.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [cards[i], cards[j]] = [cards[j], cards[i]];
        }
        return cards;
    }

    function manilha(vira) {
        return ranks[(ranks.indexOf(vira.rank) + 1) % ranks.length];
    }

    function strength(card, m) {
        if (card.covered) return -1;
        return card.rank === m ? 10 + suits.indexOf(card.suit) : ranks.indexOf(card.rank);
    }

    function strongest(hand, m) {
        const max = Math.max(...hand.map(c => strength(c, m)));
        return hand.map((c, i) => strength(c, m) === max ? i : -1).filter(i => i >= 0);
    }

    function round(plays, m) {
        const max = Math.max(...plays.map(p => strength(p.card, m)));
        const top = plays.filter(p => strength(p.card, m) === max);
        return {
            team: new Set(top.map(p => p.player % 2)).size > 1 ? null : top[0].player % 2,
            leader: top[0].player
        };
    }

    function winner(results) {
        if (results.length < 2) return undefined;
        const [a, b, c] = results;
        if (a === null && b !== null) return b;
        if (a !== null && (b === null || a === b)) return a;
        if (results.length === 3) return c === null ? a : c;
        return undefined;
    }

    function nextRaise(value) {
        return ladder[ladder.indexOf(value) + 1];
    }

    function canRaise(state, player) {
        return state.phase === 'play' && state.special === 'normal' &&
            state.turn === player && nextRaise(state.value) !== undefined &&
            (state.raiseRight === null || state.raiseRight === player % 2);
    }

    function resolveBet(value, pending, action) {
        if (action === 'run') return { winner: pending.team, points: value };
        if (action !== 'accept' && action !== 'raise') throw Error('Resposta inválida');
        if (action === 'raise' && pending.target === 12) throw Error('Aposta máxima');
        const accepted = pending.target;
        return {
            value: accepted,
            raiseRight: 1 - pending.team,
            pending: action === 'raise' ? { team: 1 - pending.team, target: nextRaise(accepted) } : null
        };
    }

    function legalCards(state, player) {
        const hand = state.hands[player];
        if (state.special !== 'iron' && state.rounds[0] === null) return strongest(hand, state.m);
        return hand.map((_, i) => i);
    }

    // Signals describe a common rank or the suit of a current manilha.
    const signals = [
        { id: 'three', icon: '👄', label: '3', gesture: 'Morder o lábio', rank: '3' },
        { id: 'ace', icon: '👅', label: 'A', gesture: 'Mostrar a língua', rank: 'A' },
        { id: 'two', icon: '😗', label: '2', gesture: 'Fazer bico', rank: '2' },
        { id: 'diamonds', icon: '😙', label: 'Ouros', gesture: 'Assobiar', suit: '♦' },
        { id: 'spades', icon: '😏', label: 'Espadas', gesture: 'Sorrir de lado', suit: '♠' },
        { id: 'hearts', icon: '😉', label: 'Copas', gesture: 'Piscar', suit: '♥' },
        { id: 'clubs', icon: '😳', label: 'Zap', gesture: 'Erguer as sobrancelhas', suit: '♣' }
    ];

    function signalMatches(card, signal, m) {
        return signal.suit ? card.rank === m && card.suit === signal.suit :
            card.rank !== m && card.rank === signal.rank;
    }

    function availableSignals(state, player) {
        if (state.phase !== 'play' || state.special === 'iron' ||
            state.signaled[player]) return [];
        return signals.filter(signal => state.hands[player].some(card =>
            signalMatches(card, signal, state.m)));
    }

    function signalStrength(signal, m) {
        return signal.suit ? strength({ rank: m, suit: signal.suit }, m) :
            ranks.indexOf(signal.rank);
    }

    const api = { ranks, suits, ladder, deck, shuffle, manilha, strength, strongest,
        round, winner, nextRaise, canRaise, resolveBet, legalCards, signals, signalMatches, availableSignals, signalStrength };
    if (typeof module !== 'undefined') module.exports = api;
    else root.Truco = api;
})(globalThis);

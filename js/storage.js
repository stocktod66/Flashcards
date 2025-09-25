// js/storage.js

const getDecks = () => {
    try {
        const decks = localStorage.getItem('flashcard_decks');
        return decks ? JSON.parse(decks) : [];
    } catch (e) {
        console.error('Error getting decks from localStorage', e);
        return [];
    }
};

const saveDecks = (decks) => {
    try {
        localStorage.setItem('flashcard_decks', JSON.stringify(decks));
    } catch (e) {
        console.error('Error saving decks to localStorage', e);
    }
};

const getDeck = (deckId) => {
    const decks = getDecks();
    return decks.find(deck => deck.id === deckId);
};

const saveDeck = (deck) => {
    const decks = getDecks();
    const existingIndex = decks.findIndex(d => d.id === deck.id);
    if (existingIndex > -1) {
        decks[existingIndex] = deck;
    } else {
        decks.push(deck);
    }
    saveDecks(decks);
};

const deleteDeck = (deckId) => {
    let decks = getDecks();
    decks = decks.filter(deck => deck.id !== deckId);
    saveDecks(decks);
};

// Card Operations
const addCardToDeck = (deckId, card) => {
    const deck = getDeck(deckId);
    if (deck) {
        if (!deck.cards.find(c => c.spanish === card.spanish)) {
            deck.cards.push(card);
            saveDeck(deck);
            return true;
        }
    }
    return false; // Deck not found or card already exists
};

const updateCardInDeck = (deckId, updatedCard) => {
    const deck = getDeck(deckId);
    if (deck) {
        const cardIndex = deck.cards.findIndex(c => c.id === updatedCard.id);
        if (cardIndex > -1) {
            deck.cards[cardIndex] = updatedCard;
            saveDeck(deck);
            return true;
        }
    }
    return false; // Deck or card not found
};

const deleteCardFromDeck = (deckId, cardId) => {
    const deck = getDeck(deckId);
    if (deck) {
        const initialLength = deck.cards.length;
        deck.cards = deck.cards.filter(c => c.id !== cardId);
        if (deck.cards.length < initialLength) {
            saveDeck(deck);
            return true;
        }
    }
    return false; // Deck or card not found
};

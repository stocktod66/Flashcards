// js/card-manager.js

let currentDeckId = null;

const cardViewSection = document.getElementById('card-view');
const deckSection = document.getElementById('decks');
const cardViewDeckName = document.getElementById('card-view-deck-name');
const backToDecksBtn = document.getElementById('back-to-decks');
const addCardForm = document.getElementById('add-card-form');
const cardList = document.getElementById('card-list');

const spanishInput = document.getElementById('card-spanish');
const englishInput = document.getElementById('card-english');
const pronunciationInput = document.getElementById('card-pronunciation');
const exampleSpanishInput = document.getElementById('card-example-spanish');
const exampleEnglishInput = document.getElementById('card-example-english');

const showCardView = (deckId) => {
    currentDeckId = deckId;
    const deck = getDeck(deckId);
    cardViewDeckName.textContent = deck.name;
    deckSection.classList.add('hidden');
    cardViewSection.classList.remove('hidden');
    renderCards();
};

const showDeckView = () => {
    currentDeckId = null;
    deckSection.classList.remove('hidden');
    cardViewSection.classList.add('hidden');
    renderDecks();
};

const renderCards = () => {
    const deck = getDeck(currentDeckId);
    cardList.innerHTML = '';
    if (!deck || deck.cards.length === 0) {
        cardList.innerHTML = '<p>No cards in this deck. Add one!</p>';
        return;
    }

    deck.cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card-item');
        cardElement.innerHTML = `
            <p><strong>Spanish:</strong> ${card.spanish}</p>
            <p><strong>English:</strong> ${card.english}</p>
            <p><em>Pronunciation:</em> ${card.pronunciation || 'N/A'}</p>
            <blockquote>Spanish: ${card.exampleSpanish || 'N/A'}</blockquote>
            <blockquote>English: ${card.exampleEnglish || 'N/A'}</blockquote>
            <button class="edit-card-btn" data-id="${card.id}">Edit</button>
            <button class="delete-card-btn" data-id="${card.id}">Delete</button>
        `;
        cardList.appendChild(cardElement);
    });
};

const handleAddCard = (e) => {
    e.preventDefault();
    const newCard = {
        id: `card-${Date.now()}`,
        spanish: spanishInput.value.trim(),
        english: englishInput.value.trim(),
        pronunciation: pronunciationInput.value.trim(),
        exampleSpanish: exampleSpanishInput.value.trim(),
        exampleEnglish: exampleEnglishInput.value.trim(),
        createdDate: new Date(),
        timesCorrect: 0,
        timesIncorrect: 0,
        lastReviewed: null,
        isMarkedWrong: false
    };

    if (!newCard.spanish || !newCard.english) {
        alert('Spanish and English terms are required.');
        return;
    }

    if (addCardToDeck(currentDeckId, newCard)) {
        addCardForm.reset();
        renderCards();
    } else {
        alert('A card with this Spanish word already exists in the deck.');
    }
};

const handleDeleteCard = (e) => {
    if (e.target.classList.contains('delete-card-btn')) {
        const cardId = e.target.dataset.id;
        if (confirm('Are you sure you want to delete this card?')) {
            deleteCardFromDeck(currentDeckId, cardId);
            renderCards();
        }
    }
};

const handleEditCard = (e) => {
    if (e.target.classList.contains('edit-card-btn')) {
        const cardId = e.target.dataset.id;
        const deck = getDeck(currentDeckId);
        const card = deck.cards.find(c => c.id === cardId);
        const cardElement = e.target.closest('.card-item');

        cardElement.innerHTML = `
            <input type="text" class="edit-card-spanish" value="${card.spanish}" required>
            <input type="text" class="edit-card-english" value="${card.english}" required>
            <input type="text" class="edit-card-pronunciation" value="${card.pronunciation || ''}">
            <textarea class="edit-card-example-spanish">${card.exampleSpanish || ''}</textarea>
            <textarea class="edit-card-example-english">${card.exampleEnglish || ''}</textarea>
            <button class="save-card-btn" data-id="${card.id}">Save</button>
            <button class="cancel-edit-card-btn">Cancel</button>
        `;
    }
};

const handleSaveCard = (e) => {
    if (e.target.classList.contains('save-card-btn')) {
        const cardId = e.target.dataset.id;
        const cardElement = e.target.closest('.card-item');
        
        const updatedCard = {
            id: cardId,
            spanish: cardElement.querySelector('.edit-card-spanish').value.trim(),
            english: cardElement.querySelector('.edit-card-english').value.trim(),
            pronunciation: cardElement.querySelector('.edit-card-pronunciation').value.trim(),
            exampleSpanish: cardElement.querySelector('.edit-card-example-spanish').value.trim(),
            exampleEnglish: cardElement.querySelector('.edit-card-example-english').value.trim(),
        };

        if (!updatedCard.spanish || !updatedCard.english) {
            alert('Spanish and English terms cannot be empty.');
            return;
        }

        const deck = getDeck(currentDeckId);
        const originalCard = deck.cards.find(c => c.id === cardId);
        Object.assign(originalCard, updatedCard);
        
        updateCardInDeck(currentDeckId, originalCard);
        renderCards();
    }
};

const handleCancelEditCard = (e) => {
    if (e.target.classList.contains('cancel-edit-card-btn')) {
        renderCards();
    }
};

const initCardManager = () => {
    backToDecksBtn.addEventListener('click', showDeckView);
    addCardForm.addEventListener('submit', handleAddCard);
    cardList.addEventListener('click', handleDeleteCard);
    cardList.addEventListener('click', handleEditCard);
    cardList.addEventListener('click', handleSaveCard);
    cardList.addEventListener('click', handleCancelEditCard);
    deckList.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-deck-btn')) {
            const deckId = e.target.dataset.id;
            showCardView(deckId);
        }
    });
};

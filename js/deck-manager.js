// js/deck-manager.js

const deckList = document.getElementById('deck-list');
const addDeckForm = document.getElementById('add-deck-form');
const deckNameInput = document.getElementById('deck-name');
const deckTopicInput = document.getElementById('deck-topic');

const renderDecks = () => {
    const decks = getDecks();
    deckList.innerHTML = '';
    if (decks.length === 0) {
        deckList.innerHTML = '<p>No decks yet. Create one!</p>';
        return;
    }

    decks.forEach(deck => {
        const deckElement = document.createElement('div');
        deckElement.classList.add('deck-item');
        deckElement.innerHTML = `
            <h3>${deck.name}</h3>
            <p>${deck.topic || 'No topic'}</p>
            <p>${deck.cards.length} cards</p>
            <button class="edit-deck-btn" data-id="${deck.id}">Rename</button>
            <button class="delete-deck-btn" data-id="${deck.id}">Delete</button>
            <button class="view-deck-btn" data-id="${deck.id}">View Cards</button>
        `;
        deckList.appendChild(deckElement);
    });
};

const handleAddDeck = (e) => {
    e.preventDefault();
    const name = deckNameInput.value.trim();
    const topic = deckTopicInput.value.trim();

    if (!name) {
        alert('Deck name is required.');
        return;
    }

    const newDeck = {
        id: `deck-${Date.now()}`,
        name,
        topic,
        cards: [],
        createdDate: new Date(),
        lastStudied: null
    };

    saveDeck(newDeck);
    addDeckForm.reset();
    renderDecks();
};

const handleDeleteDeck = (e) => {
    if (e.target.classList.contains('delete-deck-btn')) {
        const deckId = e.target.dataset.id;
        if (confirm('Are you sure you want to delete this deck?')) {
            deleteDeck(deckId);
            renderDecks();
        }
    }
};

const handleEditDeck = (e) => {
    if (e.target.classList.contains('edit-deck-btn')) {
        const deckId = e.target.dataset.id;
        const deck = getDeck(deckId);
        const deckElement = e.target.closest('.deck-item');
        
        deckElement.innerHTML = `
            <input type="text" class="edit-deck-name" value="${deck.name}" required>
            <input type="text" class="edit-deck-topic" value="${deck.topic || ''}">
            <button class="save-deck-btn" data-id="${deck.id}">Save</button>
            <button class="cancel-edit-deck-btn">Cancel</button>
        `;
    }
};

const handleSaveDeck = (e) => {
    if (e.target.classList.contains('save-deck-btn')) {
        const deckId = e.target.dataset.id;
        const deckElement = e.target.closest('.deck-item');
        const newName = deckElement.querySelector('.edit-deck-name').value.trim();
        const newTopic = deckElement.querySelector('.edit-deck-topic').value.trim();

        if (!newName) {
            alert('Deck name cannot be empty.');
            return;
        }

        const deck = getDeck(deckId);
        deck.name = newName;
        deck.topic = newTopic;
        saveDeck(deck);
        renderDecks();
    }
};

const handleCancelEdit = (e) => {
    if (e.target.classList.contains('cancel-edit-deck-btn')) {
        renderDecks();
    }
};

const initDeckManager = () => {
    renderDecks();
    addDeckForm.addEventListener('submit', handleAddDeck);
    deckList.addEventListener('click', handleDeleteDeck);
    deckList.addEventListener('click', handleEditDeck);
    deckList.addEventListener('click', handleSaveDeck);
    deckList.addEventListener('click', handleCancelEdit);
};

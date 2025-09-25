// js/study-session.js

let studySessionDeck = null;
let cardsInSession = [];
let currentCardIndex = 0;

const studySection = document.getElementById('study');
const progressIndicator = document.getElementById('progress-indicator');
const flashcard = document.getElementById('flashcard');
const cardFront = document.querySelector('.card-front');
const cardBack = document.querySelector('.card-back');
const wrongBtn = document.getElementById('wrong-btn');
const rightBtn = document.getElementById('right-btn');
const exitStudyBtn = document.getElementById('exit-study-btn');


const startStudySession = (deckId) => {
    studySessionDeck = getDeck(deckId);
    if (!studySessionDeck || studySessionDeck.cards.length === 0) {
        alert('This deck has no cards to study.');
        return;
    }

    cardsInSession = [...studySessionDeck.cards];
    currentCardIndex = 0;
    // Fisher-Yates shuffle
    for (let i = cardsInSession.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardsInSession[i], cardsInSession[j]] = [cardsInSession[j], cardsInSession[i]];
    }

    document.getElementById('decks').classList.add('hidden');
    document.getElementById('card-view').classList.add('hidden');
    studySection.classList.remove('hidden');

    showNextCard();
};

const showNextCard = () => {
    flashcard.classList.remove('flipped');
    wrongBtn.classList.add('hidden');
    rightBtn.classList.add('hidden');

    if (cardsInSession.length === 0) {
        endStudySession();
        return;
    }

    updateProgress();
    const card = cardsInSession[0];
    cardFront.innerHTML = card.spanish + (card.pronunciation ? `<br><small>${card.pronunciation}</small>` : '');
    cardBack.innerHTML = card.english + (card.exampleEnglish ? `<br><small>${card.exampleEnglish}</small>` : '');
};

const updateProgress = () => {
    progressIndicator.textContent = `${cardsInSession.length} of ${studySessionDeck.cards.length} cards remaining`;
};

const handleCardFlip = () => {
    flashcard.classList.toggle('flipped');
    if (flashcard.classList.contains('flipped')) {
        wrongBtn.classList.remove('hidden');
        rightBtn.classList.remove('hidden');
    } else {
        wrongBtn.classList.add('hidden');
        rightBtn.classList.add('hidden');
    }
};

const handleGotItRight = () => {
    const card = cardsInSession.shift();
    card.timesCorrect++;
    card.lastReviewed = new Date();
    updateCardInDeck(studySessionDeck.id, card);
    showNextCard();
};

const handleGotItWrong = () => {
    const card = cardsInSession.shift();
    cardsInSession.push(card); // Put it at the end of the array to see again
    card.timesIncorrect++;
    card.lastReviewed = new Date();
    card.isMarkedWrong = true;
    updateCardInDeck(studySessionDeck.id, card);
    showNextCard();
};

const endStudySession = () => {
    alert("Study session complete!");
    studySessionDeck.lastStudied = new Date();
    saveDeck(studySessionDeck);
    
    studySection.classList.add('hidden');
    document.getElementById('decks').classList.remove('hidden');
    renderDecks();
};

const initStudySession = () => {
    flashcard.addEventListener('click', handleCardFlip);
    rightBtn.addEventListener('click', handleGotItRight);
    wrongBtn.addEventListener('click', handleGotItWrong);
    exitStudyBtn.addEventListener('click', endStudySession);

    deckList.addEventListener('click', (e) => {
        if (e.target.closest('.deck-item') && e.target.tagName !== 'BUTTON') {
            const deckId = e.target.closest('.deck-item').querySelector('.view-deck-btn').dataset.id;
            startStudySession(deckId);
        }
    });
};

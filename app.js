// =====================
// DATA DEFINITIONS
// =====================

const vocabularyData = {
    letters: [
        { french: 'A', arabic: 'أ', letter: 'A' },
        { french: 'B', arabic: 'ب', letter: 'B' },
        { french: 'C', arabic: 'س', letter: 'C' },
        { french: 'D', arabic: 'د', letter: 'D' },
        { french: 'E', arabic: 'إ', letter: 'E' },
        { french: 'F', arabic: 'ف', letter: 'F' },
        { french: 'G', arabic: 'ج', letter: 'G' },
        { french: 'H', arabic: 'هـ', letter: 'H' },
        { french: 'I', arabic: 'ي', letter: 'I' },
        { french: 'J', arabic: 'ج', letter: 'J' },
        { french: 'K', arabic: 'ك', letter: 'K' },
        { french: 'L', arabic: 'ل', letter: 'L' },
        { french: 'M', arabic: 'م', letter: 'M' },
        { french: 'N', arabic: 'ن', letter: 'N' },
        { french: 'O', arabic: 'و', letter: 'O' },
        { french: 'P', arabic: 'ب', letter: 'P' },
        { french: 'Q', arabic: 'ك', letter: 'Q' },
        { french: 'R', arabic: 'ر', letter: 'R' },
        { french: 'S', arabic: 'س', letter: 'S' },
        { french: 'T', arabic: 'ت', letter: 'T' },
        { french: 'U', arabic: 'و', letter: 'U' },
        { french: 'V', arabic: 'ف', letter: 'V' },
        { french: 'W', arabic: 'و', letter: 'W' },
        { french: 'X', arabic: 'إكس', letter: 'X' },
        { french: 'Y', arabic: 'ي', letter: 'Y' },
        { french: 'Z', arabic: 'ز', letter: 'Z' }
    ],
    numbers: [
        { french: 'Zéro', arabic: 'صفر', number: '0' },
        { french: 'Un', arabic: 'واحد', number: '1' },
        { french: 'Deux', arabic: 'اثنان', number: '2' },
        { french: 'Trois', arabic: 'ثلاثة', number: '3' },
        { french: 'Quatre', arabic: 'أربعة', number: '4' },
        { french: 'Cinq', arabic: 'خمسة', number: '5' },
        { french: 'Six', arabic: 'ستة', number: '6' },
        { french: 'Sept', arabic: 'سبعة', number: '7' },
        { french: 'Huit', arabic: 'ثمانية', number: '8' },
        { french: 'Neuf', arabic: 'تسعة', number: '9' },
        { french: 'Dix', arabic: 'عشرة', number: '10' }
    ],
    colors: [
        { french: 'Rouge', arabic: 'أحمر', color: '#DC143C' },
        { french: 'Jaune', arabic: 'أصفر', color: '#FFD700' },
        { french: 'Bleu', arabic: 'أزرق', color: '#1E90FF' },
        { french: 'Vert', arabic: 'أخضر', color: '#32CD32' },
        { french: 'Orange', arabic: 'برتقالي', color: '#FF8C00' },
        { french: 'Violet', arabic: 'بنفسجي', color: '#8A2BE2' },
        { french: 'Rose', arabic: 'وردي', color: '#FF69B4' },
        { french: 'Marron', arabic: 'بني', color: '#8B4513' },
        { french: 'Noir', arabic: 'أسود', color: '#2F2F2F' },
        { french: 'Blanc', arabic: 'أبيض', color: '#F8F8FF' },
        { french: 'Gris', arabic: 'رمادي', color: '#808080' }
    ],
    fruits: [
        { french: 'Pomme', arabic: 'تفاحة', emoji: '🍎' },
        { french: 'Banane', arabic: 'موزة', emoji: '🍌' },
        { french: 'Orange', arabic: 'برتقالة', emoji: '🍊' },
        { french: 'Fraise', arabic: 'فراولة', emoji: '🍓' },
        { french: 'Raisin', arabic: 'عنب', emoji: '🍇' },
        { french: 'Cerise', arabic: 'كرز', emoji: '🍒' },
        { french: 'Ananas', arabic: 'أناناس', emoji: '🍍' },
        { french: 'Pêche', arabic: 'خوخ', emoji: '🍑' },
        { french: 'Poire', arabic: 'إجاص', emoji: '🍐' },
        { french: 'Pastèque', arabic: 'بطيخ', emoji: '🍉' }
    ],
    vegetables: [
        { french: 'Carotte', arabic: 'جزر', emoji: '🥕' },
        { french: 'Tomate', arabic: 'طماطم', emoji: '🍅' },
        { french: 'Concombre', arabic: 'خيار', emoji: '🥒' },
        { french: 'Laitue', arabic: 'خس', emoji: '🥬' },
        { french: 'Oignon', arabic: 'بصل', emoji: '🧅' },
        { french: 'Poivron', arabic: 'فلفل حلو', emoji: '🌶️' },
        { french: 'Pomme de terre', arabic: 'بطاطا', emoji: '🥔' },
        { french: 'Brocoli', arabic: 'بروكلي', emoji: '🥦' },
        { french: 'Maïs', arabic: 'ذرة', emoji: '🌽' },
        { french: 'Aubergine', arabic: 'باذنجان', emoji: '🍆' }
    ],
    animals: [
        { french: 'Chat', arabic: 'قط', emoji: '🐱' },
        { french: 'Chien', arabic: 'كلب', emoji: '🐶' },
        { french: 'Oiseau', arabic: 'طائر', emoji: '🐦' },
        { french: 'Poisson', arabic: 'سمكة', emoji: '🐟' },
        { french: 'Lapin', arabic: 'أرنب', emoji: '🐰' },
        { french: 'Éléphant', arabic: 'فيل', emoji: '🐘' },
        { french: 'Lion', arabic: 'أسد', emoji: '🦁' },
        { french: 'Vache', arabic: 'بقرة', emoji: '🐄' },
        { french: 'Cheval', arabic: 'حصان', emoji: '🐴' },
        { french: 'Papillon', arabic: 'فراشة', emoji: '🦋' }
    ],
    shapes: [
        { french: 'Cercle', arabic: 'دائرة', shape: 'circle', color: '#FF6B6B' },
        { french: 'Carré', arabic: 'مربع', shape: 'square', color: '#4ECDC4' },
        { french: 'Triangle', arabic: 'مثلث', shape: 'triangle', color: '#45B7D1' },
        { french: 'Rectangle', arabic: 'مستطيل', shape: 'rectangle', color: '#FFA07A' },
        { french: 'Étoile', arabic: 'نجمة', shape: 'star', color: '#FFD93D' },
        { french: 'Cœur', arabic: 'قلب', shape: 'heart', color: '#FF6B9D' },
        { french: 'Pentagone', arabic: 'خماسي', shape: 'pentagon', color: '#95E1D3' },
        { french: 'Hexagone', arabic: 'سداسي', shape: 'hexagon', color: '#C7CEEA' }
    ],
    body: [
        { french: 'Tête', arabic: 'رأس', emoji: '👤' },
        { french: 'Main', arabic: 'يد', emoji: '✋' },
        { french: 'Pied', arabic: 'قدم', emoji: '🦶' },
        { french: 'Œil', arabic: 'عين', emoji: '👁️' },
        { french: 'Oreille', arabic: 'أذن', emoji: '👂' },
        { french: 'Nez', arabic: 'أنف', emoji: '👃' },
        { french: 'Bouche', arabic: 'فم', emoji: '👄' },
        { french: 'Bras', arabic: 'ذراع', emoji: '💪' },
        { french: 'Jambe', arabic: 'ساق', emoji: '🦵' },
        { french: 'Doigt', arabic: 'إصبع', emoji: '👆' }
    ]
};

// Badge definitions
const badges = [
    { id: 'first-word', name: 'أول كلمة', description: 'تعلم أول كلمة', icon: '🌟', requirement: 1 },
    { id: 'vocabulary-10', name: 'متعلم', description: 'تعلم 10 كلمات', icon: '📚', requirement: 10 },
    { id: 'vocabulary-50', name: 'متقدم', description: 'تعلم 50 كلمة', icon: '🎓', requirement: 50 },
    { id: 'vocabulary-100', name: 'خبير', description: 'تعلم 100 كلمة', icon: '🏆', requirement: 100 },
    { id: 'score-100', name: 'مبتدئ', description: 'احصل على 100 نقطة', icon: '⭐', requirement: 100 },
    { id: 'score-500', name: 'محترف', description: 'احصل على 500 نقطة', icon: '💎', requirement: 500 },
    { id: 'score-1000', name: 'أسطورة', description: 'احصل على 1000 نقطة', icon: '👑', requirement: 1000 },
    { id: 'streak-5', name: 'سلسلة 5', description: '5 إجابات صحيحة متتالية', icon: '🔥', requirement: 5 },
    { id: 'streak-10', name: 'سلسلة 10', description: '10 إجابات صحيحة متتالية', icon: '🔥🔥', requirement: 10 },
    { id: 'memory-master', name: 'بطل الذاكرة', description: 'أكمل 10 ألعاب ذاكرة', icon: '🧠', requirement: 10 }
];

// =====================
// STATE MANAGEMENT
// =====================

let currentCategory = 'letters';
let score = 0;
let currentQuizData = [];
let currentQuestionIndex = 0;
let currentQuizType = 'letters';
let currentQuestion = null;
let streak = 0;
let bestStreak = 0;

// Memory game state
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryMoves = 0;
let memoryTimer = null;
let memorySeconds = 0;
let memoryCategory = 'colors';

// User progress (stored in localStorage)
let userProgress = {
    totalScore: 0,
    correctAnswers: 0,
    gamesPlayed: 0,
    bestStreak: 0,
    wordsLearned: new Set(),
    categoryProgress: {},
    unlockedBadges: [],
    memoryGamesCompleted: 0
};

// =====================
// INITIALIZATION
// =====================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    createStars();
    loadUserProgress();
    updateHeaderStats();
    updateCategoryProgress();

    // Initialize quiz if on quiz section
    if (!document.getElementById('quiz-section').classList.contains('hidden')) {
        startQuiz();
    }
}

// Create animated stars background
function createStars() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// =====================
// LOCAL STORAGE MANAGEMENT
// =====================

function loadUserProgress() {
    const saved = localStorage.getItem('frenchLearningProgress');
    if (saved) {
        const parsed = JSON.parse(saved);
        userProgress = {
            ...parsed,
            wordsLearned: new Set(parsed.wordsLearned || [])
        };
    }

    // Initialize category progress if not exists
    Object.keys(vocabularyData).forEach(category => {
        if (!userProgress.categoryProgress[category]) {
            userProgress.categoryProgress[category] = {
                learned: 0,
                total: vocabularyData[category].length
            };
        }
    });
}

function saveUserProgress() {
    const toSave = {
        ...userProgress,
        wordsLearned: Array.from(userProgress.wordsLearned)
    };
    localStorage.setItem('frenchLearningProgress', JSON.stringify(toSave));
    updateHeaderStats();
    checkAndUnlockBadges();
}

function updateHeaderStats() {
    document.getElementById('total-score').textContent = userProgress.totalScore;
    document.getElementById('total-badges').textContent = userProgress.unlockedBadges.length;
}

// =====================
// NAVIGATION
// =====================

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    const sectionElement = document.getElementById(section + '-section');
    sectionElement.classList.remove('hidden');

    // Find and activate the clicked button
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        if (btn.textContent.includes(getSectionName(section))) {
            btn.classList.add('active');
        }
    });

    if (section === 'quiz') {
        startQuiz();
    } else if (section === 'memory') {
        startMemoryGame();
    } else if (section === 'stats') {
        updateStatsPage();
    } else if (section === 'home') {
        updateCategoryProgress();
    }
}

function getSectionName(section) {
    const names = {
        'home': 'الرئيسية',
        'vocabulary': 'المفردات',
        'quiz': 'اختبار',
        'memory': 'الذاكرة',
        'stats': 'إحصائياتي'
    };
    return names[section] || section;
}

// =====================
// VOCABULARY SECTION
// =====================

function showVocabularyCategory(category) {
    currentCategory = category;
    showSection('vocabulary');
    document.querySelector('.nav-btn:nth-child(2)').classList.add('active');

    // Update title
    const categoryNames = {
        'letters': 'الحروف - L\'Alphabet',
        'numbers': 'الأرقام - Les Nombres',
        'colors': 'الألوان - Les Couleurs',
        'fruits': 'الفواكه - Les Fruits',
        'vegetables': 'الخضر - Les Légumes',
        'animals': 'الحيوانات - Les Animaux',
        'shapes': 'الأشكال - Les Formes',
        'body': 'أجزاء الجسم - Le Corps'
    };

    document.getElementById('vocabulary-title').textContent = categoryNames[category] || 'المفردات';

    const vocabContent = document.getElementById('vocabulary-content');
    vocabContent.innerHTML = '';

    vocabularyData[category].forEach(item => {
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.tabIndex = 0;
        card.onclick = () => playVocabularySound(item, category, card);
        card.onkeypress = (e) => {
            if (e.key === 'Enter') playVocabularySound(item, category, card);
        };

        let displayElement = '';

        if (category === 'colors') {
            const borderColor = ['#F8F8FF', '#FFD700'].includes(item.color) ? '#999' : 'transparent';
            displayElement = `<div class="color-circle" style="background: ${item.color}; border-color: ${borderColor};"></div>`;
        } else if (category === 'letters') {
            displayElement = `<div class="letter-display">${item.letter}</div>`;
        } else if (category === 'numbers') {
            displayElement = `<div class="number-display">${item.number}</div>`;
        } else if (category === 'shapes') {
            displayElement = `<div class="shape-display">${generateShapeSVG(item.shape, item.color)}</div>`;
        } else if (['fruits', 'vegetables', 'animals', 'body'].includes(category)) {
            displayElement = `<div class="emoji-display">${item.emoji}</div>`;
        }

        card.innerHTML = `
            ${displayElement}
            <div class="word">${item.french}</div>
            <div class="translation">${item.arabic}</div>
        `;
        vocabContent.appendChild(card);
    });
}

function generateShapeSVG(shape, color) {
    const svgs = {
        circle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`,
        square: `<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" fill="${color}"/></svg>`,
        triangle: `<svg viewBox="0 0 100 100"><polygon points="50,15 15,85 85,85" fill="${color}"/></svg>`,
        rectangle: `<svg viewBox="0 0 100 100"><rect x="10" y="25" width="80" height="50" fill="${color}"/></svg>`,
        star: `<svg viewBox="0 0 100 100"><polygon points="50,10 61,40 95,40 68,60 79,90 50,70 21,90 32,60 5,40 39,40" fill="${color}"/></svg>`,
        heart: `<svg viewBox="0 0 100 100"><path d="M50,90 C50,90 10,65 10,40 C10,25 20,15 30,15 C40,15 50,25 50,25 C50,25 60,15 70,15 C80,15 90,25 90,40 C90,65 50,90 50,90 Z" fill="${color}"/></svg>`,
        pentagon: `<svg viewBox="0 0 100 100"><polygon points="50,10 90,40 75,85 25,85 10,40" fill="${color}"/></svg>`,
        hexagon: `<svg viewBox="0 0 100 100"><polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" fill="${color}"/></svg>`
    };
    return svgs[shape] || svgs.circle;
}

function playVocabularySound(item, category, card) {
    card.classList.add('flipped');

    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(item.french.toLowerCase());
        utterance.lang = 'fr-FR';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }

    setTimeout(() => {
        card.classList.remove('flipped');
    }, 600);

    // Track learned word
    userProgress.wordsLearned.add(item.french);
    saveUserProgress();

    createCelebration();
}

function playAllVocabulary() {
    if ('speechSynthesis' in window && vocabularyData[currentCategory]) {
        speechSynthesis.cancel();

        let index = 0;
        const items = vocabularyData[currentCategory];

        function speakNext() {
            if (index < items.length) {
                const utterance = new SpeechSynthesisUtterance(items[index].french.toLowerCase());
                utterance.lang = 'fr-FR';
                utterance.rate = 0.8;
                utterance.onend = () => {
                    setTimeout(() => {
                        index++;
                        speakNext();
                    }, 1000);
                };
                speechSynthesis.speak(utterance);
            }
        }

        speakNext();
    }
}

// =====================
// QUIZ SECTION
// =====================

function selectQuizType(type) {
    currentQuizType = type;
    document.querySelectorAll('.quiz-type-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    startQuiz();
}

function startQuiz() {
    score = 0;
    streak = 0;
    currentQuestionIndex = 0;
    updateScore();
    updateStreak();

    currentQuizData = [];

    if (currentQuizType === 'mixed') {
        Object.keys(vocabularyData).forEach(category => {
            vocabularyData[category].forEach(item => {
                currentQuizData.push({
                    ...item,
                    category: category
                });
            });
        });
    } else {
        vocabularyData[currentQuizType].forEach(item => {
            currentQuizData.push({
                ...item,
                category: currentQuizType
            });
        });
    }

    currentQuizData = shuffleArray(currentQuizData);

    // Update question counter
    document.getElementById('total-questions').textContent = Math.min(currentQuizData.length, 10);

    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= currentQuizData.length) {
        currentQuestionIndex = 0;
        currentQuizData = shuffleArray(currentQuizData);
    }

    currentQuestion = currentQuizData[currentQuestionIndex];

    // Update question counter
    document.getElementById('question-num').textContent = (currentQuestionIndex % 10) + 1;

    // Generate French question based on category
    let questionText = getQuestionText(currentQuestion);

    document.getElementById('quiz-question').innerHTML = `
        <span>${questionText}</span>
        <button class="speak-btn" onclick="speakQuestion()" aria-label="تشغيل الصوت">🔊</button>
    `;

    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    const options = generateQuizOptions(currentQuestion, currentQuestion.category);

    options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.onclick = () => checkAnswer(option, currentQuestion, button);

        let displayContent = getDisplayContent(option);

        button.innerHTML = `${displayContent}<div style="font-size: 0.9em; color: #333; font-weight: bold;">${option.arabic}</div>`;
        button.setAttribute('data-option-index', index);
        optionsContainer.appendChild(button);
    });

    // Auto-play question
    setTimeout(() => {
        speakQuestion();
    }, 500);
}

function getQuestionText(question) {
    const templates = {
        colors: `Où est la couleur ${question.french.toLowerCase()}?`,
        letters: `Où est la lettre ${question.french}?`,
        numbers: `Où est le nombre ${question.french.toLowerCase()}?`,
        fruits: `Où est le fruit ${question.french.toLowerCase()}?`,
        vegetables: `Où est le légume ${question.french.toLowerCase()}?`,
        animals: `Où est l'animal ${question.french.toLowerCase()}?`,
        shapes: `Où est la forme ${question.french.toLowerCase()}?`,
        body: `Où est ${question.french.toLowerCase()}?`
    };

    return templates[question.category] || `Où est ${question.french.toLowerCase()}?`;
}

function getDisplayContent(option) {
    let displayContent = '';

    if (option.category === 'colors') {
        const borderColor = ['#F8F8FF', '#FFD700'].includes(option.color) ? '#999' : 'transparent';
        displayContent = `<div class="color-circle" style="background: ${option.color}; border-color: ${borderColor}; width: 60px; height: 60px; margin-bottom: 10px;"></div>`;
    } else if (option.category === 'letters') {
        displayContent = `<div class="letter-display" style="width: 60px; height: 60px; font-size: 1.5em; margin-bottom: 10px;">${option.letter}</div>`;
    } else if (option.category === 'numbers') {
        displayContent = `<div class="number-display" style="width: 60px; height: 60px; font-size: 1.5em; margin-bottom: 10px;">${option.number}</div>`;
    } else if (option.category === 'shapes') {
        displayContent = `<div class="shape-display" style="width: 60px; height: 60px; margin-bottom: 10px;">${generateShapeSVG(option.shape, option.color)}</div>`;
    } else if (['fruits', 'vegetables', 'animals', 'body'].includes(option.category)) {
        displayContent = `<div style="font-size: 3em; margin-bottom: 10px;">${option.emoji}</div>`;
    }

    return displayContent;
}

function generateQuizOptions(correctItem, category) {
    const options = [{...correctItem, category: category}];
    let allItems = [];

    if (currentQuizType === 'mixed') {
        Object.keys(vocabularyData).forEach(cat => {
            vocabularyData[cat].forEach(item => {
                allItems.push({...item, category: cat});
            });
        });
    } else {
        vocabularyData[category].forEach(item => {
            allItems.push({...item, category: category});
        });
    }

    allItems = allItems.filter(item => item.french !== correctItem.french);

    while (options.length < 4 && allItems.length > 0) {
        const randomIndex = Math.floor(Math.random() * allItems.length);
        const randomItem = allItems[randomIndex];
        options.push(randomItem);
        allItems.splice(randomIndex, 1);
    }

    return shuffleArray(options);
}

function speakQuestion() {
    if ('speechSynthesis' in window && currentQuestion) {
        speechSynthesis.cancel();

        const questionText = getQuestionText(currentQuestion);

        const utterance = new SpeechSynthesisUtterance(questionText);
        utterance.lang = 'fr-FR';
        utterance.rate = 0.7;
        speechSynthesis.speak(utterance);
    }
}

function checkAnswer(selected, correct, button) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.disabled = true);

    if (selected.french === correct.french) {
        button.classList.add('correct');
        score += 10;
        streak++;

        if (streak > bestStreak) {
            bestStreak = streak;
            userProgress.bestStreak = bestStreak;
        }

        updateScore();
        updateStreak();

        // Update progress
        userProgress.totalScore += 10;
        userProgress.correctAnswers++;
        userProgress.wordsLearned.add(correct.french);
        saveUserProgress();

        createCelebration();
        createConfetti();

        if ('speechSynthesis' in window) {
            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance('Très bien!');
                utterance.lang = 'fr-FR';
                speechSynthesis.speak(utterance);
            }, 300);
        }

        // Auto next question
        setTimeout(() => {
            nextQuestion();
        }, 1800);

    } else {
        button.classList.add('incorrect');
        streak = 0;
        updateStreak();

        options.forEach(opt => {
            if (opt.innerHTML.includes(correct.arabic)) {
                opt.classList.add('correct');
            }
        });

        if ('speechSynthesis' in window) {
            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance('Essaie encore!');
                utterance.lang = 'fr-FR';
                speechSynthesis.speak(utterance);
            }, 300);
        }
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

function resetQuiz() {
    userProgress.gamesPlayed++;
    saveUserProgress();
    startQuiz();
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateStreak() {
    document.getElementById('streak').textContent = streak;
}

// =====================
// MEMORY GAME
// =====================

function startMemoryGame() {
    memoryCategory = document.getElementById('memory-category').value;
    memoryMoves = 0;
    matchedPairs = 0;
    memorySeconds = 0;
    flippedCards = [];

    if (memoryTimer) {
        clearInterval(memoryTimer);
    }

    memoryTimer = setInterval(() => {
        memorySeconds++;
        updateMemoryTime();
    }, 1000);

    updateMemoryStats();

    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';

    // Get items for memory game
    let items = vocabularyData[memoryCategory].slice(0, 8);

    // Create pairs
    memoryCards = [];
    items.forEach((item, index) => {
        memoryCards.push({ ...item, id: index * 2, category: memoryCategory });
        memoryCards.push({ ...item, id: index * 2 + 1, category: memoryCategory });
    });

    memoryCards = shuffleArray(memoryCards);

    document.getElementById('memory-total-pairs').textContent = items.length;

    memoryCards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.dataset.cardId = card.id;
        cardElement.dataset.itemId = Math.floor(card.id / 2);

        let displayContent = getDisplayContent(card);

        cardElement.innerHTML = `
            <div class="memory-card-front">?</div>
            <div class="memory-card-back">
                ${displayContent}
                <div class="word">${card.french}</div>
            </div>
        `;

        cardElement.onclick = () => flipMemoryCard(cardElement, card);
        grid.appendChild(cardElement);
    });
}

function flipMemoryCard(cardElement, card) {
    if (flippedCards.length >= 2 ||
        cardElement.classList.contains('flipped') ||
        cardElement.classList.contains('matched')) {
        return;
    }

    cardElement.classList.add('flipped');
    flippedCards.push({ element: cardElement, card: card });

    if (flippedCards.length === 2) {
        memoryMoves++;
        updateMemoryStats();

        setTimeout(() => {
            checkMemoryMatch();
        }, 1000);
    }
}

function checkMemoryMatch() {
    const [first, second] = flippedCards;

    if (Math.floor(first.card.id / 2) === Math.floor(second.card.id / 2)) {
        // Match!
        first.element.classList.add('matched');
        second.element.classList.add('matched');
        matchedPairs++;
        updateMemoryStats();

        createCelebration();

        if (matchedPairs === memoryCards.length / 2) {
            // Game complete!
            clearInterval(memoryTimer);
            userProgress.memoryGamesCompleted++;
            saveUserProgress();

            setTimeout(() => {
                alert(`🎉 مبروك! أكملت اللعبة في ${memoryMoves} محاولة و ${formatTime(memorySeconds)}!`);
            }, 500);
        }
    } else {
        // No match
        first.element.classList.remove('flipped');
        second.element.classList.remove('flipped');
    }

    flippedCards = [];
}

function updateMemoryStats() {
    document.getElementById('memory-moves').textContent = memoryMoves;
    document.getElementById('memory-pairs-found').textContent = matchedPairs;
}

function updateMemoryTime() {
    document.getElementById('memory-time').textContent = formatTime(memorySeconds);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// =====================
// STATISTICS & BADGES
// =====================

function updateStatsPage() {
    // Update summary stats
    document.getElementById('stat-total-score').textContent = userProgress.totalScore;
    document.getElementById('stat-correct-answers').textContent = userProgress.correctAnswers;
    document.getElementById('stat-best-streak').textContent = userProgress.bestStreak;
    document.getElementById('stat-games-played').textContent = userProgress.gamesPlayed;

    // Update badges
    const badgesContainer = document.getElementById('badges-container');
    badgesContainer.innerHTML = '';

    badges.forEach(badge => {
        const isUnlocked = userProgress.unlockedBadges.includes(badge.id);

        const badgeElement = document.createElement('div');
        badgeElement.className = 'badge' + (isUnlocked ? '' : ' locked');
        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-description">${badge.description}</div>
        `;
        badgesContainer.appendChild(badgeElement);
    });

    // Update category progress bars
    updateCategoryProgressBars();
}

function updateCategoryProgressBars() {
    const container = document.getElementById('category-progress-bars');
    container.innerHTML = '';

    const categoryNames = {
        'letters': '🔤 الحروف',
        'numbers': '🔢 الأرقام',
        'colors': '🎨 الألوان',
        'fruits': '🍎 الفواكه',
        'vegetables': '🥕 الخضر',
        'animals': '🐶 الحيوانات',
        'shapes': '⭐ الأشكال',
        'body': '👋 الجسم'
    };

    Object.keys(vocabularyData).forEach(category => {
        const learned = Array.from(userProgress.wordsLearned).filter(word =>
            vocabularyData[category].some(item => item.french === word)
        ).length;

        const total = vocabularyData[category].length;
        const percentage = Math.round((learned / total) * 100);

        const progressItem = document.createElement('div');
        progressItem.className = 'progress-bar-item';
        progressItem.innerHTML = `
            <div class="progress-bar-label">
                <span>${categoryNames[category]}</span>
                <span>${learned}/${total}</span>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${percentage}%">${percentage}%</div>
            </div>
        `;
        container.appendChild(progressItem);
    });
}

function updateCategoryProgress() {
    Object.keys(vocabularyData).forEach(category => {
        const learned = Array.from(userProgress.wordsLearned).filter(word =>
            vocabularyData[category].some(item => item.french === word)
        ).length;

        const total = vocabularyData[category].length;
        const percentage = Math.round((learned / total) * 100);

        const progressElement = document.getElementById(`progress-${category}`);
        if (progressElement) {
            progressElement.style.setProperty('--progress', `${percentage}%`);
        }
    });
}

function checkAndUnlockBadges() {
    badges.forEach(badge => {
        if (!userProgress.unlockedBadges.includes(badge.id)) {
            let shouldUnlock = false;

            if (badge.id === 'first-word') {
                shouldUnlock = userProgress.wordsLearned.size >= 1;
            } else if (badge.id.startsWith('vocabulary-')) {
                const required = badge.requirement;
                shouldUnlock = userProgress.wordsLearned.size >= required;
            } else if (badge.id.startsWith('score-')) {
                const required = badge.requirement;
                shouldUnlock = userProgress.totalScore >= required;
            } else if (badge.id.startsWith('streak-')) {
                const required = badge.requirement;
                shouldUnlock = userProgress.bestStreak >= required;
            } else if (badge.id === 'memory-master') {
                shouldUnlock = userProgress.memoryGamesCompleted >= badge.requirement;
            }

            if (shouldUnlock) {
                userProgress.unlockedBadges.push(badge.id);
                showBadgeUnlocked(badge);
            }
        }
    });

    saveUserProgress();
}

function showBadgeUnlocked(badge) {
    createConfetti();

    setTimeout(() => {
        alert(`🎉 مبروك! حصلت على شارة جديدة:\n${badge.icon} ${badge.name}\n${badge.description}`);
    }, 500);
}

function resetAllProgress() {
    if (confirm('هل أنت متأكد من إعادة تعيين جميع الإحصائيات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
        localStorage.removeItem('frenchLearningProgress');
        userProgress = {
            totalScore: 0,
            correctAnswers: 0,
            gamesPlayed: 0,
            bestStreak: 0,
            wordsLearned: new Set(),
            categoryProgress: {},
            unlockedBadges: [],
            memoryGamesCompleted: 0
        };

        Object.keys(vocabularyData).forEach(category => {
            userProgress.categoryProgress[category] = {
                learned: 0,
                total: vocabularyData[category].length
            };
        });

        saveUserProgress();
        updateStatsPage();
        updateHeaderStats();
        alert('تم إعادة تعيين جميع الإحصائيات بنجاح!');
    }
}

// =====================
// VISUAL EFFECTS
// =====================

function createCelebration() {
    const celebration = document.createElement('div');
    celebration.className = 'celebration';
    celebration.textContent = ['🌟', '⭐', '✨', '🎉', '🎊', '🎈', '🎁', '🏆'][Math.floor(Math.random() * 8)];
    celebration.style.left = Math.random() * 80 + 10 + '%';
    celebration.style.top = Math.random() * 80 + 10 + '%';

    const container = document.getElementById('celebration-container');
    container.appendChild(celebration);

    setTimeout(() => {
        celebration.remove();
    }, 1000);
}

function createConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const confettiCount = 50;
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * confettiCount,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.floor(Math.random() * 10) - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }

    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < confetti.length; i++) {
            const c = confetti[i];
            ctx.beginPath();
            ctx.lineWidth = c.r / 2;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r);
            ctx.stroke();
        }

        updateConfetti();
    }

    function updateConfetti() {
        let remainingFlakes = 0;

        for (let i = 0; i < confetti.length; i++) {
            const c = confetti[i];
            c.tiltAngle += c.tiltAngleIncremental;
            c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.tilt = Math.sin(c.tiltAngle - i / 3) * 15;

            if (c.y <= canvas.height) remainingFlakes++;
        }

        if (remainingFlakes > 0) {
            requestAnimationFrame(drawConfetti);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    drawConfetti();
}

// =====================
// UTILITY FUNCTIONS
// =====================

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Handle window resize for confetti canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// =====================================================
// PLATEFORME ÉDUCATIVE - APPRENTISSAGE DU FRANÇAIS
// Architecture modulaire et professionnelle
// =====================================================

'use strict';

// =====================
// CONFIGURATION
// =====================

const CONFIG = {
    storage: {
        key: 'french_learning_progress',
        version: '2.0'
    },
    quiz: {
        defaultQuestions: 10,
        pointsPerCorrectAnswer: 10,
        autoProgressDelay: 1800
    },
    memory: {
        pairsCount: 8,
        flipBackDelay: 1000
    },
    speech: {
        lang: 'fr-FR',
        rate: 0.8
    }
};

// =====================
// DONNÉES DE VOCABULAIRE
// =====================

const vocabularyData = {
    letters: [
        { id: 'letter-a', name: 'A', letter: 'A' },
        { id: 'letter-b', name: 'B', letter: 'B' },
        { id: 'letter-c', name: 'C', letter: 'C' },
        { id: 'letter-d', name: 'D', letter: 'D' },
        { id: 'letter-e', name: 'E', letter: 'E' },
        { id: 'letter-f', name: 'F', letter: 'F' },
        { id: 'letter-g', name: 'G', letter: 'G' },
        { id: 'letter-h', name: 'H', letter: 'H' },
        { id: 'letter-i', name: 'I', letter: 'I' },
        { id: 'letter-j', name: 'J', letter: 'J' },
        { id: 'letter-k', name: 'K', letter: 'K' },
        { id: 'letter-l', name: 'L', letter: 'L' },
        { id: 'letter-m', name: 'M', letter: 'M' },
        { id: 'letter-n', name: 'N', letter: 'N' },
        { id: 'letter-o', name: 'O', letter: 'O' },
        { id: 'letter-p', name: 'P', letter: 'P' },
        { id: 'letter-q', name: 'Q', letter: 'Q' },
        { id: 'letter-r', name: 'R', letter: 'R' },
        { id: 'letter-s', name: 'S', letter: 'S' },
        { id: 'letter-t', name: 'T', letter: 'T' },
        { id: 'letter-u', name: 'U', letter: 'U' },
        { id: 'letter-v', name: 'V', letter: 'V' },
        { id: 'letter-w', name: 'W', letter: 'W' },
        { id: 'letter-x', name: 'X', letter: 'X' },
        { id: 'letter-y', name: 'Y', letter: 'Y' },
        { id: 'letter-z', name: 'Z', letter: 'Z' }
    ],
    numbers: [
        { id: 'num-0', name: 'Zéro', number: '0', image: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&h=200&fit=crop' },
        { id: 'num-1', name: 'Un', number: '1', image: 'https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?w=200&h=200&fit=crop' },
        { id: 'num-2', name: 'Deux', number: '2', image: 'https://images.unsplash.com/photo-1516450137517-162bfbeb8dba?w=200&h=200&fit=crop' },
        { id: 'num-3', name: 'Trois', number: '3', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=200&h=200&fit=crop' },
        { id: 'num-4', name: 'Quatre', number: '4', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=200&h=200&fit=crop' },
        { id: 'num-5', name: 'Cinq', number: '5', image: 'https://images.unsplash.com/photo-1485081669829-bacb8c7bb1f3?w=200&h=200&fit=crop' }
    ],
    colors: [
        { id: 'color-red', name: 'Rouge', color: '#DC143C', image: 'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?w=200&h=200&fit=crop' },
        { id: 'color-yellow', name: 'Jaune', color: '#FFD700', image: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?w=200&h=200&fit=crop' },
        { id: 'color-blue', name: 'Bleu', color: '#1E90FF', image: 'https://images.unsplash.com/photo-1464816492080-e950a5918c11?w=200&h=200&fit=crop' },
        { id: 'color-green', name: 'Vert', color: '#32CD32', image: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=200&h=200&fit=crop' },
        { id: 'color-orange', name: 'Orange', color: '#FF8C00', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop' },
        { id: 'color-purple', name: 'Violet', color: '#8A2BE2', image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=200&h=200&fit=crop' },
        { id: 'color-pink', name: 'Rose', color: '#FF69B4', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=200&fit=crop' },
        { id: 'color-brown', name: 'Marron', color: '#8B4513', image: 'https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?w=200&h=200&fit=crop' },
        { id: 'color-black', name: 'Noir', color: '#2F2F2F', image: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?w=200&h=200&fit=crop' },
        { id: 'color-white', name: 'Blanc', color: '#F8F8FF', image: 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=200&h=200&fit=crop' },
        { id: 'color-gray', name: 'Gris', color: '#808080', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&h=200&fit=crop' }
    ],
    fruits: [
        { id: 'fruit-apple', name: 'Pomme', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop' },
        { id: 'fruit-banana', name: 'Banane', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=200&h=200&fit=crop' },
        { id: 'fruit-orange', name: 'Orange', image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=200&h=200&fit=crop' },
        { id: 'fruit-strawberry', name: 'Fraise', image: 'https://images.unsplash.com/photo-1543528176-61b239494933?w=200&h=200&fit=crop' },
        { id: 'fruit-grapes', name: 'Raisin', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=200&h=200&fit=crop' },
        { id: 'fruit-cherry', name: 'Cerise', image: 'https://images.unsplash.com/photo-1591206369811-4eeb2f03bc95?w=200&h=200&fit=crop' },
        { id: 'fruit-pineapple', name: 'Ananas', image: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?w=200&h=200&fit=crop' },
        { id: 'fruit-peach', name: 'Pêche', image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=200&h=200&fit=crop' },
        { id: 'fruit-pear', name: 'Poire', image: 'https://images.unsplash.com/photo-1568642244716-4fa9fe12fe5e?w=200&h=200&fit=crop' },
        { id: 'fruit-watermelon', name: 'Pastèque', image: 'https://images.unsplash.com/photo-1621583832099-2ab7b4372e12?w=200&h=200&fit=crop' }
    ],
    vegetables: [
        { id: 'veg-carrot', name: 'Carotte', image: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=200&h=200&fit=crop' },
        { id: 'veg-tomato', name: 'Tomate', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&h=200&fit=crop' },
        { id: 'veg-cucumber', name: 'Concombre', image: 'https://images.unsplash.com/photo-1589927986089-35812378d2e9?w=200&h=200&fit=crop' },
        { id: 'veg-lettuce', name: 'Laitue', image: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=200&h=200&fit=crop' },
        { id: 'veg-onion', name: 'Oignon', image: 'https://images.unsplash.com/photo-1587486937706-7d8f33a0a5d8?w=200&h=200&fit=crop' },
        { id: 'veg-pepper', name: 'Poivron', image: 'https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?w=200&h=200&fit=crop' },
        { id: 'veg-potato', name: 'Pomme de terre', image: 'https://images.unsplash.com/photo-1596868337557-0040eda10c74?w=200&h=200&fit=crop' },
        { id: 'veg-broccoli', name: 'Brocoli', image: 'https://images.unsplash.com/photo-1583663958892-cc32e0b56984?w=200&h=200&fit=crop' },
        { id: 'veg-corn', name: 'Maïs', image: 'https://images.unsplash.com/photo-1603735037481-56c34ee567f5?w=200&h=200&fit=crop' },
        { id: 'veg-eggplant', name: 'Aubergine', image: 'https://images.unsplash.com/photo-1621516484466-7c1a821f4f01?w=200&h=200&fit=crop' }
    ],
    animals: [
        { id: 'animal-cat', name: 'Chat', image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=200&h=200&fit=crop' },
        { id: 'animal-dog', name: 'Chien', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop' },
        { id: 'animal-bird', name: 'Oiseau', image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=200&h=200&fit=crop' },
        { id: 'animal-fish', name: 'Poisson', image: 'https://images.unsplash.com/photo-1520990269108-4f2d8f1d8e2a?w=200&h=200&fit=crop' },
        { id: 'animal-rabbit', name: 'Lapin', image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=200&h=200&fit=crop' },
        { id: 'animal-elephant', name: 'Éléphant', image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=200&h=200&fit=crop' },
        { id: 'animal-lion', name: 'Lion', image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=200&h=200&fit=crop' },
        { id: 'animal-cow', name: 'Vache', image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=200&h=200&fit=crop' },
        { id: 'animal-horse', name: 'Cheval', image: 'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=200&h=200&fit=crop' },
        { id: 'animal-butterfly', name: 'Papillon', image: 'https://images.unsplash.com/photo-1593200719366-2c81f2499c41?w=200&h=200&fit=crop' }
    ],
    shapes: [
        { id: 'shape-circle', name: 'Cercle', shape: 'circle', color: '#FF6B6B' },
        { id: 'shape-square', name: 'Carré', shape: 'square', color: '#4ECDC4' },
        { id: 'shape-triangle', name: 'Triangle', shape: 'triangle', color: '#45B7D1' },
        { id: 'shape-rectangle', name: 'Rectangle', shape: 'rectangle', color: '#FFA07A' },
        { id: 'shape-star', name: 'Étoile', shape: 'star', color: '#FFD93D' },
        { id: 'shape-heart', name: 'Cœur', shape: 'heart', color: '#FF6B9D' }
    ],
    body: [
        { id: 'body-head', name: 'Tête', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
        { id: 'body-hand', name: 'Main', image: 'https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=200&h=200&fit=crop' },
        { id: 'body-foot', name: 'Pied', image: 'https://images.unsplash.com/photo-1520452112805-c6692c840af0?w=200&h=200&fit=crop' },
        { id: 'body-eye', name: 'Œil', image: 'https://images.unsplash.com/photo-1585034394616-6b63e25e4023?w=200&h=200&fit=crop' },
        { id: 'body-ear', name: 'Oreille', image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=200&h=200&fit=crop' },
        { id: 'body-nose', name: 'Nez', image: 'https://images.unsplash.com/photo-1614465853827-6a757ffe78ac?w=200&h=200&fit=crop' },
        { id: 'body-mouth', name: 'Bouche', image: 'https://images.unsplash.com/photo-1559291001-693fb9166cda?w=200&h=200&fit=crop' },
        { id: 'body-arm', name: 'Bras', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop' },
        { id: 'body-leg', name: 'Jambe', image: 'https://images.unsplash.com/photo-1626949031774-1bff6f5bc0f4?w=200&h=200&fit=crop' },
        { id: 'body-finger', name: 'Doigt', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=200&h=200&fit=crop' }
    ]
};

// =====================
// DÉFINITION DES BADGES
// =====================

const badges = [
    { id: 'first-word', name: 'Premier pas', description: 'Premier mot appris', icon: '🌟', requirement: 1, type: 'words' },
    { id: 'vocabulary-10', name: 'Apprenti', description: '10 mots appris', icon: '📚', requirement: 10, type: 'words' },
    { id: 'vocabulary-50', name: 'Studieux', description: '50 mots appris', icon: '🎓', requirement: 50, type: 'words' },
    { id: 'vocabulary-100', name: 'Expert', description: '100 mots appris', icon: '🏆', requirement: 100, type: 'words' },
    { id: 'score-100', name: 'Débutant', description: '100 points obtenus', icon: '⭐', requirement: 100, type: 'score' },
    { id: 'score-500', name: 'Champion', description: '500 points obtenus', icon: '💎', requirement: 500, type: 'score' },
    { id: 'score-1000', name: 'Légende', description: '1000 points obtenus', icon: '👑', requirement: 1000, type: 'score' },
    { id: 'streak-5', name: 'Série de 5', description: '5 bonnes réponses d\'affilée', icon: '🔥', requirement: 5, type: 'streak' },
    { id: 'streak-10', name: 'Série de 10', description: '10 bonnes réponses d\'affilée', icon: '🔥🔥', requirement: 10, type: 'streak' },
    { id: 'memory-master', name: 'Maître mémoire', description: '10 parties de mémoire gagnées', icon: '🧠', requirement: 10, type: 'memory' }
];

// =====================
// GESTION DE L'ÉTAT
// =====================

class AppState {
    constructor() {
        this.currentCategory = 'letters';
        this.currentQuizType = 'letters';
        this.currentQuizData = [];
        this.currentQuestion = null;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.streak = 0;

        // Memory game state
        this.memoryCards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.memoryMoves = 0;
        this.memoryTimer = null;
        this.memorySeconds = 0;
        this.memoryCategory = 'colors';

        // User progress
        this.userProgress = this.loadProgress();
    }

    loadProgress() {
        try {
            const saved = localStorage.getItem(CONFIG.storage.key);
            if (saved) {
                const parsed = JSON.parse(saved);
                return {
                    ...parsed,
                    wordsLearned: new Set(parsed.wordsLearned || [])
                };
            }
        } catch (error) {
            console.error('Erreur lors du chargement de la progression:', error);
        }

        return this.getDefaultProgress();
    }

    getDefaultProgress() {
        const progress = {
            version: CONFIG.storage.version,
            totalScore: 0,
            correctAnswers: 0,
            gamesPlayed: 0,
            bestStreak: 0,
            wordsLearned: new Set(),
            categoryProgress: {},
            unlockedBadges: [],
            memoryGamesCompleted: 0
        };

        // Initialize category progress
        Object.keys(vocabularyData).forEach(category => {
            progress.categoryProgress[category] = {
                learned: 0,
                total: vocabularyData[category].length
            };
        });

        return progress;
    }

    saveProgress() {
        try {
            const toSave = {
                ...this.userProgress,
                wordsLearned: Array.from(this.userProgress.wordsLearned)
            };
            localStorage.setItem(CONFIG.storage.key, JSON.stringify(toSave));
            this.updateHeaderStats();
            this.checkAndUnlockBadges();
        } catch (error) {
            console.error('Erreur lors de la sauvegarde de la progression:', error);
        }
    }

    updateHeaderStats() {
        const scoreEl = document.getElementById('total-score');
        const badgesEl = document.getElementById('total-badges');

        if (scoreEl) scoreEl.textContent = this.userProgress.totalScore;
        if (badgesEl) badgesEl.textContent = this.userProgress.unlockedBadges.length;
    }

    checkAndUnlockBadges() {
        badges.forEach(badge => {
            if (this.userProgress.unlockedBadges.includes(badge.id)) return;

            let shouldUnlock = false;

            switch (badge.type) {
                case 'words':
                    shouldUnlock = this.userProgress.wordsLearned.size >= badge.requirement;
                    break;
                case 'score':
                    shouldUnlock = this.userProgress.totalScore >= badge.requirement;
                    break;
                case 'streak':
                    shouldUnlock = this.userProgress.bestStreak >= badge.requirement;
                    break;
                case 'memory':
                    shouldUnlock = this.userProgress.memoryGamesCompleted >= badge.requirement;
                    break;
            }

            if (shouldUnlock) {
                this.userProgress.unlockedBadges.push(badge.id);
                this.showBadgeUnlocked(badge);
            }
        });

        this.saveProgress();
    }

    showBadgeUnlocked(badge) {
        Effects.createConfetti();
        setTimeout(() => {
            alert(`🎉 Félicitations ! Nouveau badge débloqué :\n${badge.icon} ${badge.name}\n${badge.description}`);
        }, 500);
    }

    reset() {
        if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les statistiques ? Cette action est irréversible.')) {
            localStorage.removeItem(CONFIG.storage.key);
            this.userProgress = this.getDefaultProgress();
            this.saveProgress();
            alert('Statistiques réinitialisées avec succès !');
            if (document.getElementById('stats-section').classList.contains('hidden') === false) {
                UI.updateStatsPage();
            }
        }
    }
}

// =====================
// GESTION DE L'INTERFACE UTILISATEUR
// =====================

class UI {
    static init() {
        this.createStars();
        state.updateHeaderStats();
        this.updateCategoryProgress();
    }

    static createStars() {
        const starsContainer = document.querySelector('.stars');
        if (!starsContainer) return;

        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            starsContainer.appendChild(star);
        }
    }

    static showSection(section) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));

        // Remove active state from all nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

        // Show selected section
        const sectionEl = document.getElementById(`${section}-section`);
        if (sectionEl) {
            sectionEl.classList.remove('hidden');
        }

        // Activate corresponding nav button
        const navButtons = Array.from(document.querySelectorAll('.nav-btn'));
        const sectionNames = { home: 'Accueil', vocabulary: 'Vocabulaire', quiz: 'Quiz', memory: 'Mémoire', stats: 'Progrès' };
        const targetName = sectionNames[section];

        navButtons.forEach(btn => {
            if (btn.textContent.includes(targetName)) {
                btn.classList.add('active');
            }
        });

        // Initialize section-specific functionality
        if (section === 'quiz') {
            Quiz.start();
        } else if (section === 'memory') {
            Memory.start();
        } else if (section === 'stats') {
            this.updateStatsPage();
        } else if (section === 'home') {
            this.updateCategoryProgress();
        }
    }

    static updateCategoryProgress() {
        Object.keys(vocabularyData).forEach(category => {
            const learned = Array.from(state.userProgress.wordsLearned).filter(word =>
                vocabularyData[category].some(item => item.name === word)
            ).length;

            const total = vocabularyData[category].length;
            const percentage = Math.round((learned / total) * 100);

            const progressEl = document.getElementById(`progress-${category}`);
            if (progressEl) {
                progressEl.style.setProperty('--progress', `${percentage}%`);
            }
        });
    }

    static updateStatsPage() {
        // Update summary stats
        document.getElementById('stat-total-score').textContent = state.userProgress.totalScore;
        document.getElementById('stat-correct-answers').textContent = state.userProgress.correctAnswers;
        document.getElementById('stat-best-streak').textContent = state.userProgress.bestStreak;
        document.getElementById('stat-games-played').textContent = state.userProgress.gamesPlayed;

        // Update badges
        this.renderBadges();

        // Update category progress bars
        this.updateCategoryProgressBars();
    }

    static renderBadges() {
        const container = document.getElementById('badges-container');
        if (!container) return;

        container.innerHTML = '';

        badges.forEach(badge => {
            const isUnlocked = state.userProgress.unlockedBadges.includes(badge.id);

            const badgeEl = document.createElement('div');
            badgeEl.className = 'badge' + (isUnlocked ? '' : ' locked');
            badgeEl.innerHTML = `
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-description">${badge.description}</div>
            `;
            container.appendChild(badgeEl);
        });
    }

    static updateCategoryProgressBars() {
        const container = document.getElementById('category-progress-bars');
        if (!container) return;

        container.innerHTML = '';

        const categoryNames = {
            'letters': '🔤 Alphabet',
            'numbers': '🔢 Nombres',
            'colors': '🎨 Couleurs',
            'fruits': '🍎 Fruits',
            'vegetables': '🥕 Légumes',
            'animals': '🐶 Animaux',
            'shapes': '⭐ Formes',
            'body': '👋 Corps humain'
        };

        Object.keys(vocabularyData).forEach(category => {
            const learned = Array.from(state.userProgress.wordsLearned).filter(word =>
                vocabularyData[category].some(item => item.name === word)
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
}

// =====================
// GESTION DU VOCABULAIRE
// =====================

class Vocabulary {
    static show(category) {
        state.currentCategory = category;
        UI.showSection('vocabulary');

        const categoryTitles = {
            'letters': 'Alphabet Français',
            'numbers': 'Les Nombres (0-5)',
            'colors': 'Les Couleurs',
            'fruits': 'Les Fruits',
            'vegetables': 'Les Légumes',
            'animals': 'Les Animaux',
            'shapes': 'Les Formes Géométriques',
            'body': 'Le Corps Humain'
        };

        document.getElementById('vocabulary-title').textContent = categoryTitles[category] || 'Vocabulaire';

        const container = document.getElementById('vocabulary-content');
        container.innerHTML = '';

        vocabularyData[category].forEach(item => {
            const card = this.createVocabCard(item, category);
            container.appendChild(card);
        });
    }

    static createVocabCard(item, category) {
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Apprendre ${item.name}`);

        card.onclick = () => this.playSound(item, card);
        card.onkeypress = (e) => {
            if (e.key === 'Enter') this.playSound(item, card);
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
            displayElement = `<div class="shape-display">${this.generateShapeSVG(item.shape, item.color)}</div>`;
        } else if (item.image) {
            displayElement = `<div class="image-display"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23ddd%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22%3E${item.name}%3C/text%3E%3C/svg%3E'"/></div>`;
        }

        card.innerHTML = `
            ${displayElement}
            <div class="word">${item.name}</div>
        `;

        return card;
    }

    static generateShapeSVG(shape, color) {
        const svgs = {
            circle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`,
            square: `<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" fill="${color}"/></svg>`,
            triangle: `<svg viewBox="0 0 100 100"><polygon points="50,15 15,85 85,85" fill="${color}"/></svg>`,
            rectangle: `<svg viewBox="0 0 100 100"><rect x="10" y="25" width="80" height="50" fill="${color}"/></svg>`,
            star: `<svg viewBox="0 0 100 100"><polygon points="50,10 61,40 95,40 68,60 79,90 50,70 21,90 32,60 5,40 39,40" fill="${color}"/></svg>`,
            heart: `<svg viewBox="0 0 100 100"><path d="M50,90 C50,90 10,65 10,40 C10,25 20,15 30,15 C40,15 50,25 50,25 C50,25 60,15 70,15 C80,15 90,25 90,40 C90,65 50,90 50,90 Z" fill="${color}"/></svg>`
        };
        return svgs[shape] || svgs.circle;
    }

    static playSound(item, card) {
        card.classList.add('flipped');

        Speech.speak(item.name.toLowerCase());

        setTimeout(() => {
            card.classList.remove('flipped');
        }, 600);

        // Track learned word
        state.userProgress.wordsLearned.add(item.name);
        state.saveProgress();

        Effects.createCelebration();
    }

    static playAll() {
        if (!vocabularyData[state.currentCategory]) return;

        Speech.cancel();
        const items = vocabularyData[state.currentCategory];
        let index = 0;

        function speakNext() {
            if (index < items.length) {
                Speech.speak(items[index].name.toLowerCase(), () => {
                    setTimeout(() => {
                        index++;
                        speakNext();
                    }, 1000);
                });
            }
        }

        speakNext();
    }
}

// =====================
// GESTION DU QUIZ
// =====================

class Quiz {
    static start() {
        state.score = 0;
        state.streak = 0;
        state.currentQuestionIndex = 0;
        this.updateScore();
        this.updateStreak();

        state.currentQuizData = [];

        if (state.currentQuizType === 'mixed') {
            Object.keys(vocabularyData).forEach(category => {
                vocabularyData[category].forEach(item => {
                    state.currentQuizData.push({ ...item, category });
                });
            });
        } else {
            vocabularyData[state.currentQuizType].forEach(item => {
                state.currentQuizData.push({ ...item, category: state.currentQuizType });
            });
        }

        state.currentQuizData = this.shuffleArray(state.currentQuizData);

        document.getElementById('total-questions').textContent = Math.min(state.currentQuizData.length, CONFIG.quiz.defaultQuestions);

        this.showQuestion();
    }

    static showQuestion() {
        if (state.currentQuestionIndex >= state.currentQuizData.length) {
            state.currentQuestionIndex = 0;
            state.currentQuizData = this.shuffleArray(state.currentQuizData);
        }

        state.currentQuestion = state.currentQuizData[state.currentQuestionIndex];

        document.getElementById('question-num').textContent = (state.currentQuestionIndex % CONFIG.quiz.defaultQuestions) + 1;

        const questionText = `Trouve : ${state.currentQuestion.name}`;

        document.getElementById('quiz-question').innerHTML = `
            <span>${questionText}</span>
            <button class="speak-btn" onclick="speakQuestion()" aria-label="Écouter la question">🔊</button>
        `;

        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';

        const options = this.generateOptions(state.currentQuestion, state.currentQuestion.category);

        options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'quiz-option';
            button.onclick = () => this.checkAnswer(option, state.currentQuestion, button);

            let displayContent = Vocabulary.createVocabCard(option, option.category).querySelector('[class*="display"]').outerHTML;

            button.innerHTML = `${displayContent}<div style="font-size: 0.9em; color: #333; font-weight: bold; margin-top: 8px;">${option.name}</div>`;
            button.setAttribute('data-option-index', index);
            optionsContainer.appendChild(button);
        });

        setTimeout(() => this.speakQuestion(), 500);
    }

    static generateOptions(correct, category) {
        const options = [{ ...correct, category }];
        let allItems = [];

        if (state.currentQuizType === 'mixed') {
            Object.keys(vocabularyData).forEach(cat => {
                vocabularyData[cat].forEach(item => {
                    allItems.push({ ...item, category: cat });
                });
            });
        } else {
            vocabularyData[category].forEach(item => {
                allItems.push({ ...item, category });
            });
        }

        allItems = allItems.filter(item => item.name !== correct.name);

        while (options.length < 4 && allItems.length > 0) {
            const randomIndex = Math.floor(Math.random() * allItems.length);
            options.push(allItems[randomIndex]);
            allItems.splice(randomIndex, 1);
        }

        return this.shuffleArray(options);
    }

    static speakQuestion() {
        if (state.currentQuestion) {
            Speech.speak(`Trouve : ${state.currentQuestion.name}`);
        }
    }

    static checkAnswer(selected, correct, button) {
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(opt => opt.disabled = true);

        if (selected.id === correct.id) {
            button.classList.add('correct');
            state.score += CONFIG.quiz.pointsPerCorrectAnswer;
            state.streak++;

            if (state.streak > state.userProgress.bestStreak) {
                state.userProgress.bestStreak = state.streak;
            }

            this.updateScore();
            this.updateStreak();

            state.userProgress.totalScore += CONFIG.quiz.pointsPerCorrectAnswer;
            state.userProgress.correctAnswers++;
            state.userProgress.wordsLearned.add(correct.name);
            state.saveProgress();

            Effects.createCelebration();
            Effects.createConfetti();

            Speech.speak('Très bien!');

            setTimeout(() => this.next(), CONFIG.quiz.autoProgressDelay);
        } else {
            button.classList.add('incorrect');
            state.streak = 0;
            this.updateStreak();

            options.forEach(opt => {
                if (opt.innerHTML.includes(correct.name)) {
                    opt.classList.add('correct');
                }
            });

            Speech.speak('Essaie encore!');
        }
    }

    static next() {
        state.currentQuestionIndex++;
        this.showQuestion();
    }

    static reset() {
        state.userProgress.gamesPlayed++;
        state.saveProgress();
        this.start();
    }

    static selectType(type) {
        state.currentQuizType = type;
        document.querySelectorAll('.quiz-type-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        this.start();
    }

    static updateScore() {
        document.getElementById('score').textContent = state.score;
    }

    static updateStreak() {
        document.getElementById('streak').textContent = state.streak;
    }

    static shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }
}

// =====================
// JEU DE MÉMOIRE
// =====================

class Memory {
    static start() {
        state.memoryCategory = document.getElementById('memory-category').value;
        state.memoryMoves = 0;
        state.matchedPairs = 0;
        state.memorySeconds = 0;
        state.flippedCards = [];

        if (state.memoryTimer) clearInterval(state.memoryTimer);

        state.memoryTimer = setInterval(() => {
            state.memorySeconds++;
            this.updateTime();
        }, 1000);

        this.updateStats();

        const grid = document.getElementById('memory-grid');
        grid.innerHTML = '';

        let items = vocabularyData[state.memoryCategory].slice(0, CONFIG.memory.pairsCount);

        state.memoryCards = [];
        items.forEach((item, index) => {
            state.memoryCards.push({ ...item, id: index * 2, category: state.memoryCategory });
            state.memoryCards.push({ ...item, id: index * 2 + 1, category: state.memoryCategory });
        });

        state.memoryCards = Quiz.shuffleArray(state.memoryCards);

        document.getElementById('memory-total-pairs').textContent = items.length;

        state.memoryCards.forEach((card, index) => {
            const cardEl = this.createCard(card);
            grid.appendChild(cardEl);
        });
    }

    static createCard(card) {
        const cardEl = document.createElement('div');
        cardEl.className = 'memory-card';
        cardEl.dataset.cardId = card.id;
        cardEl.dataset.itemId = Math.floor(card.id / 2);

        let displayContent = Vocabulary.createVocabCard(card, card.category).querySelector('[class*="display"]')?.outerHTML || '';

        cardEl.innerHTML = `
            <div class="memory-card-front">?</div>
            <div class="memory-card-back">
                ${displayContent}
                <div class="word">${card.name}</div>
            </div>
        `;

        cardEl.onclick = () => this.flip(cardEl, card);
        return cardEl;
    }

    static flip(cardEl, card) {
        if (state.flippedCards.length >= 2 ||
            cardEl.classList.contains('flipped') ||
            cardEl.classList.contains('matched')) {
            return;
        }

        cardEl.classList.add('flipped');
        state.flippedCards.push({ element: cardEl, card: card });

        if (state.flippedCards.length === 2) {
            state.memoryMoves++;
            this.updateStats();

            setTimeout(() => this.checkMatch(), CONFIG.memory.flipBackDelay);
        }
    }

    static checkMatch() {
        const [first, second] = state.flippedCards;

        if (Math.floor(first.card.id / 2) === Math.floor(second.card.id / 2)) {
            first.element.classList.add('matched');
            second.element.classList.add('matched');
            state.matchedPairs++;
            this.updateStats();

            Effects.createCelebration();

            if (state.matchedPairs === state.memoryCards.length / 2) {
                clearInterval(state.memoryTimer);
                state.userProgress.memoryGamesCompleted++;
                state.saveProgress();

                setTimeout(() => {
                    alert(`🎉 Bravo ! Partie terminée en ${state.memoryMoves} coups et ${this.formatTime(state.memorySeconds)} !`);
                }, 500);
            }
        } else {
            first.element.classList.remove('flipped');
            second.element.classList.remove('flipped');
        }

        state.flippedCards = [];
    }

    static updateStats() {
        document.getElementById('memory-moves').textContent = state.memoryMoves;
        document.getElementById('memory-pairs-found').textContent = state.matchedPairs;
    }

    static updateTime() {
        document.getElementById('memory-time').textContent = this.formatTime(state.memorySeconds);
    }

    static formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// =====================
// GESTION DE LA PAROLE
// =====================

class Speech {
    static speak(text, onEnd = null) {
        if (!('speechSynthesis' in window)) return;

        this.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = CONFIG.speech.lang;
        utterance.rate = CONFIG.speech.rate;

        if (onEnd) utterance.onend = onEnd;

        speechSynthesis.speak(utterance);
    }

    static cancel() {
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
        }
    }
}

// =====================
// EFFETS VISUELS
// =====================

class Effects {
    static createCelebration() {
        const celebration = document.createElement('div');
        celebration.className = 'celebration';
        celebration.textContent = ['🌟', '⭐', '✨', '🎉', '🎊', '🎈', '🎁', '🏆'][Math.floor(Math.random() * 8)];
        celebration.style.left = Math.random() * 80 + 10 + '%';
        celebration.style.top = Math.random() * 80 + 10 + '%';

        const container = document.getElementById('celebration-container');
        if (container) {
            container.appendChild(celebration);
            setTimeout(() => celebration.remove(), 1000);
        }
    }

    static createConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;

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

        function draw() {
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

            update();
        }

        function update() {
            let remainingFlakes = 0;

            for (let i = 0; i < confetti.length; i++) {
                const c = confetti[i];
                c.tiltAngle += c.tiltAngleIncremental;
                c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
                c.tilt = Math.sin(c.tiltAngle - i / 3) * 15;

                if (c.y <= canvas.height) remainingFlakes++;
            }

            if (remainingFlakes > 0) {
                requestAnimationFrame(draw);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        draw();
    }
}

// =====================
// FONCTIONS GLOBALES (pour les handlers onclick)
// =====================

function showSection(section) {
    UI.showSection(section);
}

function showVocabularyCategory(category) {
    Vocabulary.show(category);
}

function playAllVocabulary() {
    Vocabulary.playAll();
}

function selectQuizType(type) {
    Quiz.selectType(type);
}

function speakQuestion() {
    Quiz.speakQuestion();
}

function nextQuestion() {
    Quiz.next();
}

function resetQuiz() {
    Quiz.reset();
}

function startMemoryGame() {
    Memory.start();
}

function resetAllProgress() {
    state.reset();
}

// =====================
// INITIALISATION
// =====================

let state;

document.addEventListener('DOMContentLoaded', () => {
    state = new AppState();
    UI.init();
});

// Handle window resize for confetti canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

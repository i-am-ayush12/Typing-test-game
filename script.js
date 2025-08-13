// Typing Test Game - Complete Implementation
class TypingTest {
    constructor() {
        this.texts = {
            easy: [
                "the quick brown fox jumps over the lazy dog and runs through the green forest where many animals live peacefully together in harmony with nature and the environment around them creating a beautiful ecosystem that supports all forms of life including birds that sing melodious songs every morning when the sun rises above the horizon bringing warmth and light to the world below where flowers bloom in vibrant colors and trees grow tall reaching towards the sky",
                "reading books is one of the most wonderful activities that can expand your mind and take you on incredible journeys to distant lands and different time periods where you can meet fascinating characters and learn about their adventures and experiences while sitting comfortably in your favorite chair at home surrounded by the peaceful silence that allows you to focus completely on the words and stories that unfold before your eyes page after page revealing new mysteries",
                "music has the incredible power to touch our hearts and souls in ways that words alone cannot express bringing people together from different cultures and backgrounds through the universal language of melody and rhythm that transcends all barriers and boundaries creating connections between strangers who share the same emotional response to beautiful sounds and harmonies that fill the air with joy and happiness during celebrations and gatherings where families and friends come together",
                "cooking delicious meals is an art form that requires creativity patience and love as you carefully select the finest ingredients from local markets and gardens where fresh vegetables fruits and herbs grow naturally under the warm sunshine and gentle rain that nourishes the soil and provides everything needed for healthy growth and development of plants that will eventually become part of wonderful dishes that bring families together around the dinner table",
                "walking through peaceful gardens filled with colorful flowers and green plants provides a sense of calm and tranquility that helps reduce stress and anxiety while connecting us with the natural world that surrounds us every day but often goes unnoticed in our busy lives filled with work and responsibilities that demand our constant attention and energy leaving little time for quiet reflection and appreciation of the simple beauty that exists all around us"
            ],
            medium: [
                "Technology has completely revolutionized the way we communicate and work in the Modern World where Digital devices allow us to connect with people across the Globe instantly through Various platforms and Applications that have transformed Business Education Healthcare and Entertainment Industries beyond Recognition creating New opportunities for Innovation and Growth while also presenting Unique challenges that require Careful consideration and Strategic planning to address Effectively as we Navigate through this Digital transformation",
                "The Art of Programming requires Patience Logic and Creativity as Developers work tirelessly to solve Complex problems through Elegant code Solutions that can Process vast amounts of Data and perform Sophisticated calculations in Milliseconds while maintaining High levels of Security and Reliability that Users expect from Modern software Applications and Systems that power Everything from Simple mobile Games to Advanced artificial Intelligence platforms that are Reshaping Industries and creating New possibilities",
                "Climate Change represents one of the Most pressing Issues of our Time requiring Immediate action from Governments Businesses and Individuals around the World to protect our Planet for Future generations who will inherit the Environmental consequences of our Current decisions and Actions regarding Energy consumption Transportation choices and Industrial practices that continue to Impact Global weather patterns and Ecosystem stability in Ways that Scientists are Still working to fully Understand",
                "Education serves as the Foundation of Progress in Human society providing Individuals with Knowledge Skills and Critical thinking abilities needed to Navigate Complex challenges and Opportunities that arise throughout their Personal and Professional lives while Contributing meaningfully to their Communities and the Broader world through Innovation Leadership and Service to Others who may benefit from their Expertise and Experience gained through Years of Learning and Practice in Various fields",
                "The Human Brain contains Billions of interconnected Neurons that work together Continuously to Process Information create Thoughts generate Emotions and Control bodily Functions through Complex networks of Chemical and Electrical signals that Scientists are Still studying to Better understand How consciousness Memory Learning and Decision making occur at the Cellular and Molecular levels where Incredible processes take place Every second of Every day without our Conscious awareness"
            ],
            hard: [
                "Quantum Mechanics represents a Fundamental theory in Physics that describes the Physical properties of Nature at the Scale of Atoms & Sub-atomic particles, where Traditional laws of Classical physics Break down completely! Scientists like Einstein, Bohr & Heisenberg developed Mathematical frameworks (1900-1930) to explain Bizarre phenomena: Wave-particle duality, Superposition, Entanglement... These concepts Challenge our Basic understanding of Reality itself. For example, Schrödinger's famous thought-experiment with a Cat demonstrates how Quantum objects can exist in Multiple states Simultaneously until Observed/Measured.",
                "Artificial Intelligence & Machine Learning algorithms are Transforming Industries by Automating Complex decision-making processes & Pattern recognition tasks that Previously required Human expertise. Companies like Google, Microsoft, Amazon & Tesla invest Billions ($50+ billion annually) in AI research & Development. Deep Learning networks with 100+ Million parameters can: Recognize images (99.5% accuracy), Translate languages, Generate realistic Text/Art, Drive autonomous vehicles, Diagnose diseases... However, Ethical concerns arise: Job displacement (30-40% of jobs at Risk by 2030), Algorithmic bias, Privacy violations, Weaponization potential...",
                "Cryptocurrency & Blockchain technology Promise to Revolutionize Financial systems through Decentralized, Transparent & Immutable transaction Records that eliminate Traditional intermediaries (Banks, Governments). Bitcoin (₿), created by 'Satoshi Nakamoto' (2008), uses Proof-of-Work consensus requiring Massive computational Power (~150 TWh annually - more than Argentina!). Ethereum introduced Smart contracts - Self-executing agreements with Terms directly written into Code. Market capitalization reached $3+ Trillion (2021 peak) before Volatile corrections. Key advantages: 24/7 trading, Global accessibility, Lower fees (0.1-1% vs. 3-5% Traditional), Censorship resistance...",
                "The Philosophical implications of Consciousness & Free will have Puzzled Thinkers for Centuries, raising Fundamental questions about the Nature of Human experience & Reality itself. René Descartes (1596-1650) proposed Mind-body dualism: 'Cogito ergo sum' - 'I think, therefore I am.' Modern Neuroscience challenges this View through Studies showing Brain activity Preceding conscious Decisions by 300-500 milliseconds (Libet experiments, 1983). Determinism vs. Free will: If Every event Results from Prior causes, are we truly 'Free' to choose? Compatibilists argue Free will & Determinism can Coexist...",
                "Neuroplasticity demonstrates the Brain's Remarkable ability to Reorganize itself by Forming New neural Connections throughout Life in Response to Learning & Experience, Challenging the Old belief that Adult brains were 'Fixed' & unchangeable. Research by Scientists like Michael Merzenich & Norman Doidge (2000s) revealed that Intensive practice can Literally rewire Brain circuits within Weeks/Months! Examples: London taxi drivers develop Enlarged hippocampi (Spatial memory), Musicians show Expanded motor & Auditory cortices, Meditation increases Gray matter Density... Stroke patients can Recover Functions through Targeted rehabilitation that Forces Healthy brain Regions to 'Take over' Damaged areas."
            ]
        };

        this.currentText = '';
        this.currentPosition = 0;
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        this.timeLeft = 60;
        this.errors = 0;
        this.totalCharacters = 0;
        this.isTestActive = false;
        this.userName = '';
        this.userStats = {
            totalTests: 0,
            bestWpm: 0,
            bestAccuracy: 0,
            testHistory: [],
            achievements: [],
            firstTestDate: null
        };

        this.initializeElements();
        this.bindEvents();
        this.checkUserName();
    }

    initializeElements() {
        this.difficultySelect = document.getElementById('difficulty');
        this.timerSelect = document.getElementById('timer');
        this.textDisplay = document.getElementById('text-display');
        this.textInput = document.getElementById('text-input');
        this.startBtn = document.getElementById('start-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.results = document.getElementById('results');
        
        // Stats elements
        this.wpmElement = document.getElementById('wpm');
        this.accuracyElement = document.getElementById('accuracy');
        this.timeLeftElement = document.getElementById('time-left');
        this.errorsElement = document.getElementById('errors');
        
        // Results elements
        this.finalWpmElement = document.getElementById('final-wpm');
        this.finalAccuracyElement = document.getElementById('final-accuracy');
        this.finalErrorsElement = document.getElementById('final-errors');
        this.finalCharactersElement = document.getElementById('final-characters');
        this.performanceMessageElement = document.getElementById('performance-message');
        
        // Username and evolution elements
        this.usernameModal = document.getElementById('username-modal');
        this.usernameInput = document.getElementById('username-input');
        this.startJourneyBtn = document.getElementById('start-journey-btn');
        this.userNameDisplay = document.getElementById('user-name-display');
        this.evolutionBtn = document.getElementById('evolution-btn');
        this.evolutionPage = document.getElementById('evolution-page');
        this.closeEvolutionBtn = document.getElementById('close-evolution-btn');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startTest());
        this.resetBtn.addEventListener('click', () => this.resetTest());
        this.textInput.addEventListener('input', () => this.handleInput());
        this.difficultySelect.addEventListener('change', () => this.loadText());
        this.timerSelect.addEventListener('change', () => this.updateTimer());
        
        // Username and evolution events
        this.startJourneyBtn.addEventListener('click', () => this.setUserName());
        this.usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.setUserName();
        });
        this.evolutionBtn.addEventListener('click', () => this.showEvolution());
        this.closeEvolutionBtn.addEventListener('click', () => this.hideEvolution());
        
        // Prevent paste
        this.textInput.addEventListener('paste', (e) => e.preventDefault());
    }

    loadText() {
        const difficulty = this.difficultySelect.value;
        const texts = this.texts[difficulty];
        this.currentText = texts[Math.floor(Math.random() * texts.length)];
        this.displayText();
        this.resetStats();
    }

    displayText() {
        this.textDisplay.innerHTML = this.currentText
            .split('')
            .map((char, index) => {
                let className = '';
                if (index < this.currentPosition) {
                    className = this.textInput.value[index] === char ? 'correct' : 'incorrect';
                } else if (index === this.currentPosition) {
                    className = 'current';
                }
                return `<span class="${className}">${char}</span>`;
            })
            .join('');
    }

    startTest() {
        this.isTestActive = true;
        this.startTime = new Date();
        this.textInput.disabled = false;
        this.textInput.focus();
        this.textInput.value = '';
        this.currentPosition = 0;
        
        this.startBtn.innerHTML = '<i class="fas fa-clock"></i> Test Running...';
        this.startBtn.disabled = true;
        
        this.timeLeft = parseInt(this.timerSelect.value);
        this.timeLeftElement.textContent = this.timeLeft;
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.timeLeftElement.textContent = this.timeLeft;
            
            if (this.timeLeft <= 0) {
                this.endTest();
            }
        }, 1000);
        
        this.displayText();
    }

    handleInput() {
        if (!this.isTestActive) return;
        
        const inputValue = this.textInput.value;
        this.currentPosition = inputValue.length;
        this.totalCharacters = inputValue.length;
        
        // Count errors
        this.errors = 0;
        for (let i = 0; i < inputValue.length; i++) {
            if (inputValue[i] !== this.currentText[i]) {
                this.errors++;
            }
        }
        
        this.updateStats();
        this.displayText();
        
        // Check if test is complete
        if (inputValue === this.currentText) {
            this.endTest();
        }
    }

    updateStats() {
        // Calculate WPM
        const timeElapsed = (new Date() - this.startTime) / 1000 / 60; // in minutes
        const wordsTyped = this.textInput.value.trim().split(' ').length;
        const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
        
        // Calculate accuracy
        const accuracy = this.totalCharacters > 0 
            ? Math.round(((this.totalCharacters - this.errors) / this.totalCharacters) * 100)
            : 100;
        
        this.wpmElement.textContent = wpm;
        this.accuracyElement.textContent = accuracy + '%';
        this.errorsElement.textContent = this.errors;
    }

    endTest() {
        this.isTestActive = false;
        this.endTime = new Date();
        clearInterval(this.timer);
        
        this.textInput.disabled = true;
        this.startBtn.innerHTML = '<i class="fas fa-play"></i> Start Test';
        this.startBtn.disabled = false;
        
        this.showResults();
    }

    showResults() {
        const timeElapsed = (this.endTime - this.startTime) / 1000 / 60; // in minutes
        const wordsTyped = this.textInput.value.trim().split(' ').length;
        const finalWpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
        const finalAccuracy = this.totalCharacters > 0 
            ? Math.round(((this.totalCharacters - this.errors) / this.totalCharacters) * 100)
            : 100;
        
        this.finalWpmElement.textContent = finalWpm;
        this.finalAccuracyElement.textContent = finalAccuracy + '%';
        this.finalErrorsElement.textContent = this.errors;
        this.finalCharactersElement.textContent = this.totalCharacters;
        
        // Performance message
        let message = '';
        let messageClass = '';
        
        if (finalWpm >= 60 && finalAccuracy >= 95) {
            message = '🏆 Excellent! You\'re a typing master!';
            messageClass = 'excellent';
        } else if (finalWpm >= 40 && finalAccuracy >= 90) {
            message = '👍 Good job! Keep practicing to improve further.';
            messageClass = 'good';
        } else if (finalWpm >= 25 && finalAccuracy >= 80) {
            message = '📈 Not bad! Focus on accuracy and speed will follow.';
            messageClass = 'good';
        } else {
            message = '💪 Keep practicing! Every expert was once a beginner.';
            messageClass = 'needs-improvement';
        }
        
        this.performanceMessageElement.textContent = message;
        this.performanceMessageElement.className = `performance-message ${messageClass}`;
        
        // Record test result
        this.recordTestResult(finalWpm, finalAccuracy);
        
        this.results.classList.remove('hidden');
        this.results.scrollIntoView({ behavior: 'smooth' });
    }

    resetTest() {
        this.isTestActive = false;
        clearInterval(this.timer);
        
        this.textInput.disabled = true;
        this.textInput.value = '';
        this.startBtn.innerHTML = '<i class="fas fa-play"></i> Start Test';
        this.startBtn.disabled = false;
        
        this.results.classList.add('hidden');
        this.loadText();
        this.resetStats();
        this.updateTimer();
    }

    resetStats() {
        this.currentPosition = 0;
        this.errors = 0;
        this.totalCharacters = 0;
        this.startTime = null;
        this.endTime = null;
        
        this.wpmElement.textContent = '0';
        this.accuracyElement.textContent = '100%';
        this.errorsElement.textContent = '0';
    }

    updateTimer() {
        this.timeLeft = parseInt(this.timerSelect.value);
        this.timeLeftElement.textContent = this.timeLeft;
    }

    // Username and Evolution Methods
    checkUserName() {
        const savedName = localStorage.getItem('typingTestUserName');
        const savedStats = localStorage.getItem('typingTestUserStats');
        
        if (savedName) {
            this.userName = savedName;
            this.userNameDisplay.textContent = this.userName;
            this.usernameModal.style.display = 'none';
            
            if (savedStats) {
                this.userStats = JSON.parse(savedStats);
            }
            
            this.loadText();
        } else {
            this.usernameModal.style.display = 'flex';
            this.usernameInput.focus();
        }
    }

    setUserName() {
        const name = this.usernameInput.value.trim();
        if (name.length >= 2) {
            this.userName = name;
            this.userNameDisplay.textContent = this.userName;
            localStorage.setItem('typingTestUserName', this.userName);
            
            this.usernameModal.style.display = 'none';
            this.loadText();
        } else {
            alert('Please enter a name with at least 2 characters.');
        }
    }

    saveUserStats() {
        localStorage.setItem('typingTestUserStats', JSON.stringify(this.userStats));
    }

    showEvolution() {
        this.evolutionPage.classList.remove('hidden');
        this.updateEvolutionPage();
    }

    hideEvolution() {
        this.evolutionPage.classList.add('hidden');
        this.evolutionPage.style.display = 'none';
    }

    updateEvolutionPage() {
        // Update stats
        document.getElementById('total-tests').textContent = this.userStats.totalTests;
        document.getElementById('best-wpm').textContent = this.userStats.bestWpm;
        document.getElementById('best-accuracy').textContent = this.userStats.bestAccuracy + '%';
        
        // Calculate days practicing
        const daysPracticing = this.userStats.firstTestDate 
            ? Math.ceil((new Date() - new Date(this.userStats.firstTestDate)) / (1000 * 60 * 60 * 24))
            : 0;
        document.getElementById('days-practicing').textContent = daysPracticing;
        
        // Update test history
        this.updateTestHistory();
        
        // Update achievements
        this.updateAchievements();
        
        // Update chart placeholder
        const chart = document.getElementById('progress-chart');
        chart.innerHTML = `<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666;">📈 Progress chart will show your improvement over time (${this.userStats.testHistory.length} tests completed)</div>`;
    }

    updateTestHistory() {
        const historyContainer = document.getElementById('test-history');
        
        if (this.userStats.testHistory.length === 0) {
            historyContainer.innerHTML = '<div class="no-data">No test results yet. Start typing to see your progress!</div>';
            return;
        }
        
        const recentTests = this.userStats.testHistory.slice(-10).reverse();
        historyContainer.innerHTML = recentTests.map(test => `
            <div class="test-result">
                <div class="test-date">${new Date(test.date).toLocaleDateString()}</div>
                <div class="test-stats">
                    <div class="test-stat">
                        <div class="test-stat-value">${test.wpm}</div>
                        <div class="test-stat-label">WPM</div>
                    </div>
                    <div class="test-stat">
                        <div class="test-stat-value">${test.accuracy}%</div>
                        <div class="test-stat-label">Accuracy</div>
                    </div>
                    <div class="test-stat">
                        <div class="test-stat-value">${test.difficulty}</div>
                        <div class="test-stat-label">Level</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateAchievements() {
        const achievements = [
            { id: 'first-steps', condition: () => this.userStats.totalTests >= 1 },
            { id: 'speed-demon', condition: () => this.userStats.bestWpm >= 40 },
            { id: 'accuracy-master', condition: () => this.userStats.bestAccuracy >= 95 },
            { id: 'typing-king', condition: () => this.userStats.bestWpm >= 60 },
            { id: 'consistent', condition: () => this.checkConsistentPractice() },
            { id: 'scholar', condition: () => this.userStats.totalTests >= 50 }
        ];
        
        const achievementElements = document.querySelectorAll('.achievement');
        achievements.forEach((achievement, index) => {
            const element = achievementElements[index];
            if (achievement.condition()) {
                element.classList.remove('locked');
                element.classList.add('unlocked');
                if (!this.userStats.achievements.includes(achievement.id)) {
                    this.userStats.achievements.push(achievement.id);
                    this.showAchievementNotification(element.querySelector('span').textContent);
                }
            }
        });
    }

    checkConsistentPractice() {
        if (this.userStats.testHistory.length < 5) return false;
        
        const recentDates = this.userStats.testHistory
            .slice(-5)
            .map(test => new Date(test.date).toDateString());
        
        const uniqueDates = [...new Set(recentDates)];
        return uniqueDates.length >= 5;
    }

    showAchievementNotification(achievementName) {
        // Create achievement notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ffd700, #ffed4e);
            color: #333;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 8px 25px rgba(255, 215, 0, 0.3);
            z-index: 1001;
            font-weight: 600;
            animation: slideIn 0.5s ease;
        `;
        notification.innerHTML = `🏆 Achievement Unlocked: ${achievementName}!`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    recordTestResult(wpm, accuracy) {
        const testResult = {
            date: new Date().toISOString(),
            wpm: wpm,
            accuracy: accuracy,
            difficulty: this.difficultySelect.value,
            duration: parseInt(this.timerSelect.value)
        };
        
        this.userStats.totalTests++;
        this.userStats.testHistory.push(testResult);
        
        if (wpm > this.userStats.bestWpm) {
            this.userStats.bestWpm = wpm;
        }
        
        if (accuracy > this.userStats.bestAccuracy) {
            this.userStats.bestAccuracy = accuracy;
        }
        
        if (!this.userStats.firstTestDate) {
            this.userStats.firstTestDate = new Date().toISOString();
        }
        
        this.saveUserStats();
        this.updateAchievements();
    }
}

// Initialize the typing test when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TypingTest();
});

// Add some keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to reset
    if (e.key === 'Escape') {
        const resetBtn = document.getElementById('reset-btn');
        resetBtn.click();
    }
    
    // Enter key to start (when not typing)
    if (e.key === 'Enter' && !document.getElementById('text-input').disabled && document.getElementById('text-input') !== document.activeElement) {
        const startBtn = document.getElementById('start-btn');
        if (!startBtn.disabled) {
            startBtn.click();
        }
    }
});

// Add smooth animations and effects
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to elements
    const elements = document.querySelectorAll('.stat-item, .text-container, .input-container, .btn');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
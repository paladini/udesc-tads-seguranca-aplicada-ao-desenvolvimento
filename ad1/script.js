// Quiz Data - Guardiões da Segurança Digital
const quizQuestions = [
    {
        question: "Como Guardiões da Segurança Digital, qual dos três pilares fundamentais garante que apenas pessoas autorizadas tenham acesso aos dados?",
        options: [
            "Disponibilidade",
            "Confidencialidade",
            "Integridade",
            "Autenticidade"
        ],
        correct: 1,
        explanation: "A Confidencialidade é o pilar que garante que a informação só seja acessível por pessoas devidamente autorizadas, sendo fundamental para a proteção de dados empresariais."
    },
    {
        question: "O que caracteriza um ataque de phishing que os Guardiões devem identificar?",
        options: [
            "Instalação de vírus no computador",
            "Roubo físico de dispositivos",
            "E-mails falsos que se passam por fontes legítimas",
            "Ataque direto aos servidores da empresa"
        ],
        correct: 2,
        explanation: "Phishing é a técnica de enviar e-mails falsos que se passam por fontes legítimas para roubar credenciais e informações. É uma das principais ameaças que os Guardiões devem saber identificar."
    },
    {
        question: "Na proteção dos tesouros digitais da empresa, qual é a classificação adequada para dados de clientes?",
        options: [
            "Pública",
            "Interna", 
            "Confidencial",
            "Restrita"
        ],
        correct: 2,
        explanation: "Dados de clientes são informações sensíveis que devem ser classificadas como Confidenciais pelos Guardiões, pois seu vazamento causaria danos significativos à empresa."
    },
    {
        question: "Qual é a melhor prática de segurança que todo Guardião deve seguir para senhas?",
        options: [
            "Usar o nome da empresa + ano atual",
            "Criar frases longas com símbolos e números únicos",
            "Usar a mesma senha forte em todos os sistemas",
            "Anotar a senha em um papel seguro na mesa"
        ],
        correct: 1,
        explanation: "Como Guardiões responsáveis, devemos criar frases longas com combinação de letras, números e símbolos, sendo única para cada sistema e ativando sempre o 2FA."
    },
    {
        question: "O que é ransomware e por que os Guardiões devem estar sempre alertas?",
        options: [
            "Um programa que protege arquivos automaticamente",
            "Um tipo de antivírus corporativo",
            "Malware que criptografa arquivos e exige resgate financeiro",
            "Uma técnica de backup seguro de dados"
        ],
        correct: 2,
        explanation: "Ransomware é a ameaça mais destrutiva atualmente. É um malware que criptografa arquivos da empresa e exige pagamento de resgate, podendo paralisar completamente as operações."
    },
    {
        question: "Qual a principal função da Autenticação Multifator (2FA)?",
        options: [
            "Acelerar o processo de login",
            "Adicionar uma camada extra de segurança",
            "Criptografar senhas",
            "Fazer backup das credenciais"
        ],
        correct: 1,
        explanation: "A Autenticação Multifator adiciona uma camada extra de segurança, exigindo mais de um fator para autenticação."
    },
    {
        question: "O que você deve fazer ao receber um e-mail suspeito?",
        options: [
            "Clicar no link para verificar se é real",
            "Responder perguntando se é legítimo",
            "Não clicar em nada e reportar ao TI",
            "Encaminhar para os colegas verificarem"
        ],
        correct: 2,
        explanation: "Ao receber e-mail suspeito, nunca clique em links ou anexos. Reporte imediatamente ao setor de TI."
    },
    {
        question: "Qual pilar da segurança é violado quando dados são alterados sem autorização?",
        options: [
            "Confidencialidade",
            "Disponibilidade",
            "Integridade",
            "Autenticidade"
        ],
        correct: 2,
        explanation: "A Integridade garante que a informação seja precisa e não tenha sido alterada de forma não autorizada."
    },
    {
        question: "O que é 'tailgating' no contexto de segurança física?",
        options: [
            "Seguir alguém pelas redes sociais",
            "Entrar em área restrita aproveitando que outra pessoa abriu a porta",
            "Olhar por cima do ombro para ver a tela",
            "Roubar dispositivos móveis"
        ],
        correct: 1,
        explanation: "Tailgating é entrar em uma área segura aproveitando que outra pessoa autenticada abriu a porta com seu crachá."
    },
    {
        question: "Segundo a LGPD, o que acontece em caso de vazamento de dados pessoais?",
        options: [
            "Apenas a empresa perde credibilidade",
            "Pode resultar em multas milionárias",
            "Não há consequências legais",
            "Apenas o TI é responsabilizado"
        ],
        correct: 1,
        explanation: "A LGPD estabelece multas que podem chegar a 2% do faturamento da empresa em caso de vazamento de dados pessoais."
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];
let quizStarted = false;

// DOM Elements
const startQuizBtn = document.getElementById('startQuizBtn');
const quizContent = document.getElementById('quizContent');
const quizResults = document.getElementById('quizResults');
const questionTitle = document.getElementById('questionTitle');
const questionOptions = document.getElementById('questionOptions');
const questionFeedback = document.getElementById('questionFeedback');
const nextButton = document.getElementById('nextButton');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const scoreText = document.getElementById('scoreText');

// Navigation and Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Modal functionality
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeSmoothScrolling();
    initializeAnimations();
});

// Navigation Functions
function initializeNavigation() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    hamburger.classList.toggle('active');
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.pillar-card, .asset-card, .threat-card, .defense-card, .classification-card, .compliance-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Modal Functions
function initializeModals() {
    // Close modal when clicking close button
    closeButtons.forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Focus trap for accessibility
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    }
}

function closeModal() {
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Quiz Functions
function startQuiz() {
    quizStarted = true;
    currentQuestion = 0;
    score = 0;
    selectedAnswers = [];
    
    startQuizBtn.style.display = 'none';
    quizContent.style.display = 'block';
    quizResults.style.display = 'none';
    
    showQuestion();
}

function showQuestion() {
    const question = quizQuestions[currentQuestion];
    
    // Update progress
    const progressPercentage = ((currentQuestion + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progressPercentage + '%';
    progressText.textContent = `Questão ${currentQuestion + 1} de ${quizQuestions.length}`;
    scoreText.textContent = `Pontuação: ${score}`;
    
    // Show question
    questionTitle.textContent = question.question;
    
    // Create options
    questionOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectOption(index);
        questionOptions.appendChild(optionElement);
    });
    
    // Reset feedback and next button
    questionFeedback.style.display = 'none';
    nextButton.style.display = 'none';
}

function selectOption(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(option => {
        option.classList.add('disabled');
        option.onclick = null;
    });
    
    // Mark selected option
    options[selectedIndex].classList.add('selected');
    
    // Check if correct
    const isCorrect = selectedIndex === question.correct;
    
    if (isCorrect) {
        options[selectedIndex].classList.add('correct');
        score += 10;
        showFeedback(true, question.explanation);
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        showFeedback(false, question.explanation);
    }
    
    // Store answer
    selectedAnswers.push({
        question: currentQuestion,
        selected: selectedIndex,
        correct: question.correct,
        isCorrect: isCorrect
    });
    
    // Update score display
    scoreText.textContent = `Pontuação: ${score}`;
    
    // Show next button or finish quiz
    if (currentQuestion < quizQuestions.length - 1) {
        nextButton.textContent = 'Próxima Questão';
        nextButton.onclick = nextQuestion;
    } else {
        nextButton.textContent = 'Ver Resultados';
        nextButton.onclick = showResults;
    }
    
    nextButton.style.display = 'block';
}

function showFeedback(isCorrect, explanation) {
    questionFeedback.style.display = 'block';
    questionFeedback.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    
    const icon = isCorrect ? '✅' : '❌';
    const message = isCorrect ? 'Correto!' : 'Incorreto!';
    
    questionFeedback.innerHTML = `
        <strong>${icon} ${message}</strong><br>
        ${explanation}
    `;
}

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

function showResults() {
    quizContent.style.display = 'none';
    quizResults.style.display = 'block';
    
    const percentage = Math.round((score / (quizQuestions.length * 10)) * 100);
    const correctAnswers = selectedAnswers.filter(answer => answer.isCorrect).length;
    
    // Determine performance level
    let resultClass, resultIcon, resultTitle, resultMessage;
    
    if (percentage >= 80) {
        resultClass = 'excellent';
        resultIcon = '🏆';
        resultTitle = 'Excelente!';
        resultMessage = 'Você demonstrou um conhecimento sólido em segurança da informação. Continue aplicando essas práticas no seu dia a dia!';
    } else if (percentage >= 60) {
        resultClass = 'good';
        resultIcon = '🎯';
        resultTitle = 'Bom trabalho!';
        resultMessage = 'Você tem uma boa base de conhecimento. Revise alguns conceitos e continue estudando para se tornar um guardião ainda mais eficaz!';
    } else if (percentage >= 40) {
        resultClass = 'fair';
        resultIcon = '📚';
        resultTitle = 'Continue estudando!';
        resultMessage = 'Você está no caminho certo, mas ainda há espaço para melhorar. Revise o conteúdo e pratique mais!';
    } else {
        resultClass = 'needs-improvement';
        resultIcon = '⚠️';
        resultTitle = 'Precisa melhorar';
        resultMessage = 'É importante revisar todo o conteúdo sobre segurança da informação. A segurança da empresa depende do conhecimento de cada colaborador!';
    }
    
    // Update results display
    document.getElementById('resultsIcon').textContent = resultIcon;
    document.getElementById('resultsTitle').textContent = resultTitle;
    document.getElementById('resultsMessage').textContent = resultMessage;
    
    // Create stats
    const statsHTML = `
        <div class="stat-item">
            <span class="stat-number">${score}</span>
            <span class="stat-label">Pontos</span>
        </div>
        <div class="stat-item">
            <span class="stat-number">${correctAnswers}/${quizQuestions.length}</span>
            <span class="stat-label">Acertos</span>
        </div>
        <div class="stat-item">
            <span class="stat-number">${percentage}%</span>
            <span class="stat-label">Aproveitamento</span>
        </div>
    `;
    
    document.getElementById('resultsStats').innerHTML = statsHTML;
    
    // Add result class for styling
    quizResults.className = `quiz-results ${resultClass}`;
    
    // Scroll to results
    quizResults.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function restartQuiz() {
    startQuiz();
}

// Additional Interactive Features
function initializeInteractiveFeatures() {
    // Add hover effects to cards
    const interactiveCards = document.querySelectorAll('.pillar-card, .asset-card, .threat-card, .defense-card');
    
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.innerHTML = '<i class="fas fa-lock"></i>';
        let i = 0;
        const speed = 100;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        }
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }
}

// Performance Monitoring
function trackUserEngagement() {
    let timeSpent = 0;
    let sectionsVisited = new Set();
    
    // Track time spent on page
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        timeSpent = Date.now() - startTime;
        // Here you could send analytics data to your server
        console.log(`User spent ${Math.round(timeSpent / 1000)} seconds on the page`);
        console.log(`User visited ${sectionsVisited.size} sections`);
    });
    
    // Track section visits
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                sectionsVisited.add(entry.target.id);
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Error Handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
    // Here you could implement error reporting
});

// Accessibility Features
function initializeAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#intro';
    skipLink.textContent = 'Pular para o conteúdo principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #64ffda;
        color: #0a192f;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Announce dynamic content changes for screen readers
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.cssText = `
        position: absolute;
        left: -10000px;
        width: 1px;
        height: 1px;
        overflow: hidden;
    `;
    document.body.appendChild(announcer);
    
    // Function to announce content changes
    window.announceToScreenReader = function(message) {
        announcer.textContent = message;
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    };
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeInteractiveFeatures();
    initializeAccessibility();
    trackUserEngagement();
});

// Service Worker Registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then((registration) => {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch((registrationError) => {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        startQuiz,
        selectOption,
        restartQuiz,
        openModal,
        closeModal
    };
}
// Base de datos con los 14 temas solicitados (28 cartas en total)
const pythonTopics = [
    {
        id: 1,
        concept: "Variables",
        code: "regalos = 12\nsanta_listo = True"
    },
    {
        id: 2,
        concept: "Cadenas (Strings)",
        code: "saludo = 'Feliz Navidad'\nprint(saludo.upper())"
    },
    {
        id: 3,
        concept: "Anidación",
        code: "if nieve:\n  if trineo_ok:\n    volar()"
    },
    {
        id: 4,
        concept: "Indentación",
        code: "def brindar():\n    # 4 espacios obligatorios\n    return 'Salud!'"
    },
    {
        id: 5,
        concept: "Condicional if / elif",
        code: "if nota == 10:\n  dar_bici()\nelif nota >= 7:\n  dar_dulces()"
    },
    {
        id: 6,
        concept: "Bucles while y for",
        code: "for reno in renos:\n  while hambre:\n    comer()"
    },
    {
        id: 7,
        concept: "Funciones",
        code: "def crear_juguete(tipo):\n  return f'Nuevo {tipo}'"
    },
    {
        id: 8,
        concept: "Módulos time y random",
        code: "import time, random\ntime.sleep(1)\nnum = random.randint(1,10)"
    },
    {
        id: 9,
        concept: "Módulo Turtle",
        code: "import turtle\nt = turtle.Turtle()\nt.forward(100)"
    },
    {
        id: 10,
        concept: "POO: Objetos y Métodos",
        code: "duende1 = Duende()\nduende1.envolver_regalo()"
    },
    {
        id: 11,
        concept: "POO: Eventos",
        code: "pantalla.onkey(saltar, 'space')\npantalla.listen()"
    },
    {
        id: 12,
        concept: "POO: Clases",
        code: "class Trineo:\n  def __init__(self, cap):\n    self.cap = cap"
    },
    {
        id: 13,
        concept: "POO: Herencia",
        code: "class Rodolfo(Reno):\n  def brillar_nariz(self):\n    pass"
    },
    {
        id: 14,
        concept: "Fundamentos Pygame",
        code: "pygame.init()\nventana = pygame.display.set_mode((800,600))"
    }
];

const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const matchesDisplay = document.getElementById('matches');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

let cardsArray = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

// Inicializar juego
function initGame() {
    gameBoard.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    movesDisplay.textContent = moves;
    matchesDisplay.textContent = matchedPairs;
    winModal.classList.add('hidden');

    // Crear mazo duplicando cada tema en tarjeta de Concepto y tarjeta de Código
    cardsArray = [];
    pythonTopics.forEach(item => {
        cardsArray.push({ id: item.id, type: 'concept', content: item.concept });
        cardsArray.push({ id: item.id, type: 'code', content: item.code });
    });

    // Barajar cartas (Algoritmo Fisher-Yates)
    for (let i = cardsArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardsArray[i], cardsArray[j]] = [cardsArray[j], cardsArray[i]];
    }

    // Renderizar cartas en el DOM
    cardsArray.forEach((cardData, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = cardData.id;
        card.dataset.index = index;

        const isConcept = cardData.type === 'concept';
        const badgeText = isConcept ? 'Concepto' : 'Python';
        const contentClass = isConcept ? 'card-text' : 'code-text';
        const backTypeClass = isConcept ? 'concept-type' : 'code-type';

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <span class="icon">🎁</span>
                    <span class="label">PyNavidad</span>
                </div>
                <div class="card-back ${backTypeClass}">
                    <span class="badge">${badgeText}</span>
                    <div class="${contentClass}">${cardData.content}</div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

// Lógica para voltear tarjeta
function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

// Verificar si hay coincidencia
function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.id === card2.dataset.id;

    if (isMatch) {
        disableCards(card1, card2);
    } else {
        unflipCards(card1, card2);
    }
}

// Mantener cartas emparejadas
function disableCards(card1, card2) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedPairs++;
    matchesDisplay.textContent = matchedPairs;
    flippedCards = [];

    if (matchedPairs === pythonTopics.length) {
        setTimeout(() => {
            finalMovesDisplay.textContent = moves;
            winModal.classList.remove('hidden');
        }, 600);
    }
}

// Regresar cartas a su posición original
function unflipCards(card1, card2) {
    lockBoard = true;
    setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        flippedCards = [];
        lockBoard = false;
    }, 1300);
}

// Generador de copos de nieve
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 35;

    for (let i = 0; i < snowflakeCount; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');
        flake.textContent = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
        flake.style.animationDelay = Math.random() * 5 + 's';
        flake.style.fontSize = (Math.random() * 12 + 10) + 'px';
        snowContainer.appendChild(flake);
    }
}

// Eventos de botones
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Arrancar aplicación
createSnowflakes();
initGame();

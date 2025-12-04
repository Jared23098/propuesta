const noResponses = [
    { 
        message: "¡No puede ser! Mi corazoncito no estaba listo para eso 😔",
        meme: "https://cataas.com/cat/cute/says/piensalo%20otra%20vez",
        color: "#f44336"
    },
    { 
        message: "¿Segura/o? Mira esta carita, no le puedes decir que no 🥺",
        meme: "https://cataas.com/cat/says/no%20por%20favor",
        color: "#e91e63"
    },
    { 
        message: "Mi sistema detectó un error: respuesta inválida ❤️",
        meme: "https://picsum.photos/300/200?random=2",
        color: "#9c27b0"
    },
    { 
        message: "Creo que le atinaste al botón equivocado 😳",
        meme: "https://cataas.com/cat/cute?random=3",
        color: "#ffc107"
    },
    { 
        message: "Ese botón no funciona hoy 😌 prueba el otro",
        meme: "https://picsum.photos/300/200?random=4",
        color: "#00bcd4"
    },
    {
        message: "Mejor dame un besito y luego dices SÍ 😚",
        meme: "https://cataas.com/cat/cute?random=5",
        color: "#ff9800"
    }
];

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const noBtnContainer = document.getElementById('no-btn-container');
const finalYesMessage = document.getElementById('final-yes-message');
const proposalContent = document.getElementById('proposal-content');
const mainContainer = document.getElementById('main-container');
const rejectionPopup = document.getElementById('rejection-popup');
const popupText = document.getElementById('popup-text');
const popupMeme = document.getElementById('popup-meme');
const confettiContainer = document.getElementById('confetti-container');

let noCount = 0; 
const MOBILE_BREAKPOINT = 769;

// Evento botón NO
noBtnContainer.addEventListener('click', (e) => {
    if (e.target.id !== 'no-btn' && e.target.id !== 'no-btn-container') return; 

    if (window.innerWidth >= MOBILE_BREAKPOINT || noCount > 0) {
        moveNoButton();
    }
    
    const response = noResponses[noCount % noResponses.length];
    
    popupText.textContent = response.message;
    popupMeme.src = response.meme;
    rejectionPopup.style.borderColor = response.color;
    popupText.style.color = response.color;
    rejectionPopup.classList.remove('hidden');

    noCount++;
});

function moveNoButton() {
    const buttonsContainer = document.querySelector('.buttons');
    const rect = buttonsContainer.getBoundingClientRect();

    const btnWidth = noBtnContainer.offsetWidth;
    const btnHeight = noBtnContainer.offsetHeight;

    const maxX = Math.max(20, rect.width - btnWidth - 20);
    const maxY = Math.max(20, rect.height - btnHeight - 20);
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    yesBtn.classList.add('static-btn');
    
    noBtnContainer.style.position = 'absolute';
    noBtnContainer.style.left = `${newX}px`;
    noBtnContainer.style.top = `${newY}px`;
    noBtnContainer.style.transform = 'none';
}

window.closePopup = () => {
    rejectionPopup.classList.add('hidden');
};

// Evento botón SÍ
yesBtn.addEventListener('click', () => {
    yesBtn.disabled = true; 
    noBtn.disabled = true;
    noBtnContainer.style.pointerEvents = 'none';

    proposalContent.style.opacity = '0';
    proposalContent.style.transform = 'scale(0.9)';
    proposalContent.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';

    setTimeout(() => {
        proposalContent.classList.add('hidden');
        finalYesMessage.classList.remove('hidden');

        mainContainer.style.transform = 'scale(1.05)';
        mainContainer.style.boxShadow = '0 0 100px rgba(76, 175, 80, 1)';
        mainContainer.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55), box-shadow 0.8s';

        startConfetti();

    }, 600);
});

// Confetti
function startConfetti() {
    const colors = ['#ff69b4','#e91e63','#9c27b0','#ffc107','#4caf50','#00bcd4','#ff9800','#f44336','#3f51b5','#cddc39'];
    const numConfetti = 80;

    for (let i = 0; i < numConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.top = `${-Math.random() * 20}%`;
        
        confetti.style.animationDuration = `${Math.random() * 2 + 3}s`;
        confetti.style.animationDelay = `${Math.random() * 0.5}s`;
        confetti.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        confettiContainer.appendChild(confetti);

        confetti.addEventListener('animationend', () => confetti.remove());
    }
}

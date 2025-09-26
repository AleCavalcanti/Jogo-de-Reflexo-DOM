const player1Button = document.getElementById('player1');
const player2Button = document.getElementById('player2');
const placar1 = document.getElementById('score1');
const placar2 = document.getElementById('score2');
const vencedorDiv = document.getElementById('vencedor');

let player1Score = 0;
let player2Score = 0;
let gameActive = false;


function iniciarJogo() {
    if (gameActive) return;  
    gameActive = true;
    document.body.style.backgroundColor = 'gray'; 
    vencedorDiv.textContent = '';  

    const tempoAleatorio = Math.floor(Math.random() * 4000) + 1000;

    setTimeout(() => {
        if (gameActive) {
            document.body.style.backgroundColor = 'green'; 
            gameActive = false; 
        }
    }, tempoAleatorio);
}

function clicouJogador(jogador) {
    if (gameActive) return;  
    if (document.body.style.backgroundColor === 'green') {
               if (jogador === 1) {
            player1Score++;
            placar1.textContent = player1Score;
            vencedorDiv.textContent = 'Jogador 1 venceu, parabens !';
        } else {
            player2Score++;
            placar2.textContent = player2Score;
            vencedorDiv.textContent = 'Jogador 2 venceu,parabens !';
        }
    }
    iniciarJogo(); 
}

player1Button.addEventListener('click', () => clicouJogador(1));
player2Button.addEventListener('click', () => clicouJogador(2));

// Inicia o primeiro jogo
iniciarJogo();

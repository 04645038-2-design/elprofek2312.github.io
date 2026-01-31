const canvas = document.getElementById('cartesianCanvas');
const ctx = canvas.getContext('2d');
const feedback = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const targetEl = document.getElementById('target-coords');

let targetX, targetY;
let score = 0;
const gridSize = 40; // Tamaño de cada celda

// Dibujar el plano al cargar
function drawPlane() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ddd';
    
    // Cuadrícula
    for(let i=0; i<=canvas.width; i+=gridSize) {
        ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i,400); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0,i); ctx.lineTo(400,i); ctx.stroke();
    }

    // Ejes principales
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(200, 0); ctx.lineTo(200, 400); ctx.stroke(); // Eje Y
    ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(400, 200); ctx.stroke(); // Eje X
}

function generateChallenge() {
    // Generar coordenadas entre -4 y 4
    targetX = Math.floor(Math.random() * 9) - 4;
    targetY = Math.floor(Math.random() * 9) - 4;
    targetEl.innerText = `(${targetX}, ${targetY})`;
    feedback.innerText = "";
    drawPlane();
}

canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convertir clic a coordenadas del plano (Centro es 200,200)
    const clickedX = Math.round((x - 200) / gridSize);
    const clickedY = Math.round((200 - y) / gridSize);

    if (clickedX === targetX && clickedY === targetY) {
        feedback.style.color = "green";
        feedback.innerText = "¡Correcto! +10 puntos";
        score += 10;
        scoreEl.innerText = score;
        setTimeout(generateChallenge, 1000);
    } else {
        feedback.style.color = "red";
        feedback.innerText = `Casi, marcaste (${clickedX}, ${clickedY}). Intenta de nuevo.`;
    }
});

// Inicializar
drawPlane();
generateChallenge();
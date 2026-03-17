// --- ADVANCED CURSOR LOGIC ---
const cursor = document.querySelector('.cursor');
const bodyClasses = document.body.classList;

document.addEventListener('mousemove', (e) => {
    // We update cursor position using requestAnimationFrame for smoother performance
    requestAnimationFrame(() => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
});

// Add hover effect to interactive elements
const interactables = document.querySelectorAll('a, button, input, textarea, .t-btn, .hex');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => bodyClasses.add('hovering'));
    el.addEventListener('mouseleave', () => bodyClasses.remove('hovering'));
});


// --- HTML5 CANVAS MATRIX RAIN ---
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const alphabet = katakana + latin + nums;

const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];
for (let x = 0; x < columns; x++) drops[x] = 1;

function drawMatrix() {
    ctx.fillStyle = 'rgba(3, 4, 7, 0.05)'; // Dark background with very fast fade out
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0F0'; // Green text
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        
        // Add random color change for a "Cyber" feel instead of plain matrix
        ctx.fillStyle = Math.random() > 0.98 ? '#00f3ff' : '#003300';
        
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 35);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


// --- BOOT SEQUENCE ---
const bootScreen = document.getElementById('boot-screen');
const gameUI = document.getElementById('game-ui');
const bootProgress = document.getElementById('boot-progress');
const bootLog = document.getElementById('boot-log');
const authBox = document.getElementById('auth-box');

const bootMessages = [
    "[ SYS ] INITIATING KERNEL...",
    "[ OK ] BYPASSING SECURITY PROTOCOLS...",
    "[ OK ] INJECTING CUSTOM UI ENGINES...",
    "[ SYS ] LOADING BACKEND_NINJA PROFILE...",
    "[ WARN ] EXCESSIVE POWER DETECTED.",
    "[ OK ] SYSTEMS STABILIZED."
];

let msgIndex = 0;
let progress = 0;

function simulateBoot() {
    if (msgIndex < bootMessages.length) {
        bootLog.textContent += bootMessages[msgIndex] + '\n';
        msgIndex++;
    }

    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) progress = 100;
    bootProgress.style.width = progress + '%';

    if (progress < 100) {
        setTimeout(simulateBoot, Math.random() * 200 + 100);
    } else {
        authBox.classList.remove('hidden');
        setTimeout(() => {
            bootScreen.classList.add('hidden');
            gameUI.classList.remove('hidden');
            
            // Initialize heavy UI elements after boot
            AOS.init({ duration: 800, once: true });
            initRadarChart();
        }, 1500);
    }
}
window.addEventListener('load', () => setTimeout(simulateBoot, 300));


// --- CHART.JS NEON RADAR CHART ---
function initRadarChart() {
    const ctxRadar = document.getElementById('skillsRadar').getContext('2d');
    
    // Create custom gradient setup
    let gradient = ctxRadar.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 243, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(0, 102, 255, 0.2)');

    new Chart(ctxRadar, {
        type: 'radar',
        data: {
            labels: ['Architecture', 'Databases', 'DevOps', 'Security', 'APIs', 'Performance'],
            datasets: [{
                label: 'SKILL LEVEL',
                data: [98, 95, 88, 92, 99, 90],
                backgroundColor: gradient,
                borderColor: '#00f3ff',
                pointBackgroundColor: '#ff0055',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#ff0055',
                borderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 243, 255, 0.2)' },
                    grid: { color: 'rgba(0, 243, 255, 0.2)' },
                    pointLabels: { color: '#00f3ff', font: { family: 'Orbitron', size: 12 } },
                    ticks: { display: false, min: 0, max: 100 }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}


// --- DRAGGABLE TERMINAL WINDOW ---
dragElement(document.getElementById("draggable-terminal"));

function dragElement(elmnt) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    const header = document.getElementById(elmnt.id + "-header");
    
    if (header) {
        header.onmousedown = dragMouseDown;
    } else {
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
        // Visual effect while dragging
        elmnt.style.boxShadow = "0 30px 60px rgba(0,0,0,0.9), inset 0 0 30px rgba(0, 243, 255, 0.5)";
        elmnt.style.zIndex = 100;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
        elmnt.style.boxShadow = ""; // reset
    }
}


// --- FAKE FORM SUBMISSIONS ---
document.querySelector('.comm-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btnText = document.querySelector('.btn-text');
    
    btnText.innerHTML = '[ ENCRYPTING AND SENDING... ]';
    
    setTimeout(() => {
        btnText.innerHTML = 'PACKET DELIVERED <i class="fas fa-check"></i>';
        this.reset();
        
        setTimeout(() => {
            btnText.innerHTML = 'TRANSMIT [ENTER]';
        }, 3000);
    }, 1500);
});
